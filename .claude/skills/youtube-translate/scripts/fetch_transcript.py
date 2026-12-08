"""YouTube 영상의 제목/채널과 자막을 가져와 텍스트 파일로 저장한다.

사용법:
    python fetch_transcript.py <youtube-url-or-id> <output.txt> [--lang en,ko] [--chunk 60]

출력 파일 형식:
    # title: ...
    # channel: ...
    # url: ...
    # language: en (auto-generated)
    [00:00] 문단 텍스트...
    [01:00] 문단 텍스트...

필요 패키지: youtube-transcript-api (pip install youtube-transcript-api)
"""

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request

try:
    from youtube_transcript_api import YouTubeTranscriptApi
except ImportError:
    sys.exit("youtube-transcript-api 가 없습니다: pip install youtube-transcript-api")


def extract_video_id(value: str) -> str:
    value = value.strip()
    if re.fullmatch(r"[\w-]{11}", value):
        return value
    parsed = urllib.parse.urlparse(value)
    host = (parsed.hostname or "").lower()
    if host.endswith("youtu.be"):
        return parsed.path.lstrip("/").split("/")[0]
    if "youtube" in host:
        qs = urllib.parse.parse_qs(parsed.query)
        if "v" in qs:
            return qs["v"][0]
        m = re.match(r"/(?:shorts|embed|live|v)/([\w-]{11})", parsed.path)
        if m:
            return m.group(1)
    sys.exit(f"영상 ID를 찾을 수 없습니다: {value}")


def fetch_meta(video_id: str) -> dict:
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(
        f"https://www.youtube.com/watch?v={video_id}"
    )
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            data = json.load(resp)
        return {"title": data.get("title", ""), "channel": data.get("author_name", "")}
    except Exception:
        return {"title": "", "channel": ""}


def fetch_transcript(video_id: str, langs: list[str]):
    """(snippets, language_code, is_generated) 반환. 신/구 API 모두 지원."""
    if hasattr(YouTubeTranscriptApi, "list_transcripts"):  # 0.x
        tlist = YouTubeTranscriptApi.list_transcripts(video_id)
    else:  # 1.x
        tlist = YouTubeTranscriptApi().list(video_id)

    try:
        transcript = tlist.find_transcript(langs)
    except Exception:
        # 원하는 언어가 없으면 아무 자막이나 사용 (수동 자막 우선)
        all_t = sorted(tlist, key=lambda t: t.is_generated)
        if not all_t:
            sys.exit("이 영상에는 자막이 없습니다.")
        transcript = all_t[0]

    fetched = transcript.fetch()
    snippets = []
    for s in fetched:
        if isinstance(s, dict):
            snippets.append((s["start"], s["text"]))
        else:
            snippets.append((s.start, s.text))
    return snippets, transcript.language_code, transcript.is_generated


def fmt_time(sec: float) -> str:
    sec = int(sec)
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"


def group(snippets, chunk: int):
    paras, cur, cur_start = [], [], None
    for start, text in snippets:
        text = " ".join(text.replace("\n", " ").split())
        if not text:
            continue
        if cur_start is None:
            cur_start = start
        if start - cur_start >= chunk and cur:
            paras.append((cur_start, " ".join(cur)))
            cur, cur_start = [], start
        cur.append(text)
    if cur:
        paras.append((cur_start, " ".join(cur)))
    return paras


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("output")
    ap.add_argument("--lang", default="en,ko", help="우선 자막 언어 (쉼표 구분)")
    ap.add_argument("--chunk", type=int, default=60, help="문단 묶음 단위(초)")
    args = ap.parse_args()

    video_id = extract_video_id(args.url)
    meta = fetch_meta(video_id)
    snippets, lang, generated = fetch_transcript(video_id, args.lang.split(","))
    paras = group(snippets, args.chunk)

    with open(args.output, "w", encoding="utf-8") as f:
        f.write(f"# title: {meta['title']}\n")
        f.write(f"# channel: {meta['channel']}\n")
        f.write(f"# url: https://www.youtube.com/watch?v={video_id}\n")
        f.write(f"# language: {lang}{' (auto-generated)' if generated else ''}\n")
        for start, text in paras:
            f.write(f"[{fmt_time(start)}] {text}\n")

    chars = sum(len(t) for _, t in paras)
    print(
        f"OK video_id={video_id} lang={lang} generated={generated} "
        f"paragraphs={len(paras)} chars={chars} title={meta['title']!r}"
    )


if __name__ == "__main__":
    main()
