#!/usr/bin/env python3
"""Programa un short en Buffer (YouTube Shorts y TikTok) por su API GraphQL.

La clave NO va en el repositorio: se lee de la variable BUFFER_KEY o del archivo ~/.buffer_key.

Uso:
  python3 buffer.py canales
  python3 buffer.py programar --red youtube|tiktok --url RAW_MP4 --hora 2026-11-06T21:30 \
      --texto "descripción o caption" [--titulo "Título"] [--borrador]
  python3 buffer.py lista            # publicaciones programadas
  python3 buffer.py borrar POST_ID
  python3 buffer.py cupo --hora 2026-11-28T21:30   # ¿cabe un post de YouTube? (Buffer gratis: 2 cada 24 h)
  python3 buffer.py revisar [--horas 30]           # publicaciones que FALLARON (código 1 si hay)
programar --red youtube revisa el cupo antes: si hace falta lo corre unos minutos (máx. 20) y, si no cabe, sale con
código 3 (SinCupoYouTube) sin programar nada.
--hora es hora de Ciudad de México (UTC-6, sin horario de verano).
"""
import argparse, json, os, sys, urllib.request
from datetime import datetime, timedelta, timezone

API = "https://api.buffer.com"
ORG = "6aee28be6c3957c58fca50e6"
CANALES = {"youtube": "6aee28f7e29c69a17186fa73", "tiktok": "6aee2938e29c69a17186fd79"}
CDMX = timezone(timedelta(hours=-6))


def clave():
    k = os.environ.get("BUFFER_KEY")
    if not k:
        p = os.path.expanduser("~/.buffer_key")
        if os.path.exists(p):
            k = open(p).read().strip()
    if not k:
        sys.exit("Falta la clave: exporta BUFFER_KEY o guarda ~/.buffer_key (nunca en el repo)")
    return k


def gql(query, variables=None):
    req = urllib.request.Request(API, data=json.dumps({"query": query, "variables": variables or {}}).encode(),
                                 headers={"Authorization": "Bearer " + clave(), "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        d = json.load(r)
    if d.get("errors"):
        sys.exit("Error de Buffer: " + json.dumps(d["errors"], ensure_ascii=False))
    return d["data"]


RES = """__typename
  ... on PostActionSuccess { post { id status dueAt channelId } }
  ... on MutationError { message }"""


# ---- Cupo de YouTube (28-nov-2026) ----
# Buffer gratis deja publicar en YouTube solo 2 posts por canal cada 24 h (ventana móvil, no por día de calendario;
# lo que se sube a mano en YouTube NO cuenta). Si el post se programa sin cupo, Buffer lo acepta pero FALLA a la hora
# de publicar ("The daily posting limit for this channel has been reached"). Por eso revisamos el cupo ANTES.
# Con horarios fijos, el post de hoy queda exactamente 24 h después del de ayer y el límite se decide por segundos:
# dejamos MARGEN minutos de colchón.
CUPO_YT = int(os.environ.get("BUFFER_CUPO_YT", "2"))     # súbelo (p. ej. 100) si Iván contrata un plan de paga
MARGEN = timedelta(minutes=4)
VENTANA = timedelta(hours=24)
RETRASO_MAX = timedelta(minutes=int(os.environ.get("BUFFER_RETRASO_MAX", "20")))


def _t(s):
    return datetime.fromisoformat(s[:19]).replace(tzinfo=timezone.utc) if s else None   # Buffer da UTC con "Z"


def posts_youtube():
    """Momentos (UTC) de los posts de YouTube que Buffer cuenta: enviados (sentAt) y programados (dueAt)."""
    out = []
    for st in ("sent", "scheduled"):
        d = gql('{ posts(input:{organizationId:"%s", filter:{status:[%s], channelIds:["%s"]}}, first:100)'
                '{ edges{ node{ id status dueAt sentAt } } } }' % (ORG, st, CANALES["youtube"]))
        for e in d["posts"]["edges"]:
            n = e["node"]; t = _t(n.get("sentAt")) or _t(n.get("dueAt"))
            if t:
                out.append(t)
    return out


def hay_cupo(due, ts):
    """¿Cabe un post en `due` sin pasarse en ninguna ventana de 24 h (la suya ni las de posts ya programados después)?"""
    antes = [t for t in ts if due - VENTANA - MARGEN < t <= due + MARGEN]
    if len(antes) >= CUPO_YT:
        return False
    for f in ts:                                   # posts futuros que tendrían a este dentro de su ventana
        if due < f <= due + VENTANA + MARGEN:
            if len([t for t in ts if f - VENTANA - MARGEN < t <= f]) + 1 > CUPO_YT:
                return False
    return True


def primer_cupo(due, ts):
    """Primer momento >= due (en pasos de 1 min, hasta RETRASO_MAX) con cupo; None si no hay."""
    t = due
    while t <= due + RETRASO_MAX:
        if hay_cupo(t, ts):
            return t
        t += timedelta(minutes=1)
    return None


def programar(a):
    due = datetime.fromisoformat(a.hora).replace(tzinfo=CDMX).astimezone(timezone.utc)
    if a.red == "youtube" and not a.borrador:
        ok = primer_cupo(due, posts_youtube())
        if ok is None:
            print(json.dumps({"__typename": "SinCupoYouTube", "message":
                  "Buffer (plan gratis) no tiene cupo de YouTube a esa hora: %d posts por cada 24 h. Si se programa, "
                  "Buffer lo rechaza al publicar. Usa Metricool para YouTube o entrega el MP4 para subirlo a mano." % CUPO_YT},
                  ensure_ascii=False))
            sys.exit(3)
        if ok != due:
            print("Aviso: sin cupo exacto a las %s; se programa a las %s (CDMX) para no chocar con el límite de 24 h."
                  % (due.astimezone(CDMX).strftime("%H:%M"), ok.astimezone(CDMX).strftime("%H:%M")), file=sys.stderr)
            due = ok
    meta = {}
    if a.red == "youtube":
        meta = {"youtube": {"title": a.titulo, "privacy": "public", "madeForKids": False, "categoryId": "27",
                            "isAiGenerated": False, "notifySubscribers": True, "embeddable": True}}
    else:
        meta = {"tiktok": {"title": a.titulo, "isAiGenerated": True}}
    inp = {"channelId": CANALES[a.red], "text": a.texto, "mode": "customScheduled", "schedulingType": "automatic",
           "dueAt": due.strftime("%Y-%m-%dT%H:%M:%S.000Z"), "needsApproval": False, "saveToDraft": bool(a.borrador),
           "assets": [{"video": {"url": a.url}}], "metadata": meta}
    d = gql("mutation($i: CreatePostInput!){ createPost(input:$i){ %s } }" % RES, {"i": inp})["createPost"]
    print(json.dumps(d, ensure_ascii=False))
    if d.get("__typename") != "PostActionSuccess":
        sys.exit(1)


def main():
    ap = argparse.ArgumentParser()
    sp = ap.add_subparsers(dest="cmd", required=True)
    sp.add_parser("canales")
    sp.add_parser("lista")
    c = sp.add_parser("cupo"); c.add_argument("--hora", required=True)
    r = sp.add_parser("revisar"); r.add_argument("--horas", type=int, default=30)
    b = sp.add_parser("borrar"); b.add_argument("id")
    p = sp.add_parser("programar")
    p.add_argument("--red", choices=CANALES, required=True); p.add_argument("--url", required=True)
    p.add_argument("--hora", required=True); p.add_argument("--texto", required=True)
    p.add_argument("--titulo", default=""); p.add_argument("--borrador", action="store_true")
    a = ap.parse_args()
    if a.cmd == "canales":
        print(json.dumps(gql('{ channels(input:{organizationId:"%s"}){ id name service isDisconnected } }' % ORG), ensure_ascii=False, indent=1))
    elif a.cmd == "lista":
        d = gql('{ posts(input:{organizationId:"%s", filter:{status:[scheduled, draft]}}, first:20){ edges{ node{ id status dueAt channelId text } } } }' % ORG)
        print(json.dumps(d, ensure_ascii=False, indent=1))
    elif a.cmd == "cupo":
        due = datetime.fromisoformat(a.hora).replace(tzinfo=CDMX).astimezone(timezone.utc)
        ok = primer_cupo(due, posts_youtube())
        print("YouTube a las %s: %s" % (a.hora, "SIN CUPO en Buffer (usa Metricool o subida manual)" if ok is None else
              ("hay cupo" if ok == due else "hay cupo a las " + ok.astimezone(CDMX).strftime("%H:%M"))))
        sys.exit(0 if ok else 3)
    elif a.cmd == "revisar":
        # posts que FALLARON al publicar en las últimas N horas (Buffer los acepta al programar y fallan después)
        d = gql('{ posts(input:{organizationId:"%s", filter:{status:[error]}}, first:30){ edges{ node{ id dueAt channelId text error{ message } } } } }' % ORG)
        lim = datetime.now(timezone.utc) - timedelta(hours=a.horas); red = {v: k for k, v in CANALES.items()}; n = 0
        for e in d["posts"]["edges"]:
            x = e["node"]; t = _t(x["dueAt"])
            if t and t >= lim:
                n += 1; print("FALLÓ %s %s: %s | %s" % (red.get(x["channelId"], "?"), t.astimezone(CDMX).strftime("%d-%b %H:%M"),
                                                       (x.get("error") or {}).get("message", ""), (x.get("text") or "")[:60].replace("\n", " ")))
        print("Sin fallas en las últimas %d h" % a.horas if not n else "%d publicación(es) fallida(s)" % n)
        sys.exit(1 if n else 0)
    elif a.cmd == "borrar":
        print(json.dumps(gql('mutation{ deletePost(input:{id:"%s"}){ __typename } }' % a.id), ensure_ascii=False))
    else:
        programar(a)


if __name__ == "__main__":
    main()
