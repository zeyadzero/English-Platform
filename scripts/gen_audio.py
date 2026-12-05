#!/usr/bin/env python3
"""gen_audio.py — يولّد mp3 لكل نص في audio-list.json (edge-tts) ويعيد الترميز بـ ffmpeg.
قابل للاستكمال: الملفات الموجودة بتتخطى. --budget يحدد ثواني العمل قبل الخروج."""
import asyncio, hashlib, json, os, subprocess, sys, time, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'audio')
TMP = os.path.join(AUDIO, '_tmp')
VOICE = 'en-US-AriaNeural'
BUDGET = 100.0
CONC = 8

for a in sys.argv[1:]:
    if a.startswith('--budget='):
        BUDGET = float(a.split('=')[1])
    if a.startswith('--conc='):
        CONC = int(a.split('=')[1])

os.makedirs(AUDIO, exist_ok=True)
os.makedirs(TMP, exist_ok=True)

items = json.load(open(os.path.join(ROOT, 'scripts', 'audio-list.json'), encoding='utf-8'))
norm = lambda t: ' '.join(str(t).split()).lower()
key = lambda t: hashlib.sha1(norm(t).encode('utf-8')).hexdigest()[:12]
todo = [it for it in items if not os.path.exists(os.path.join(AUDIO, key(it['text']) + '.mp3'))]
print(f'total={len(items)} todo={len(todo)}', flush=True)

start = time.time()
done = {'ok': 0, 'fail': 0}
lock = asyncio.Lock()

import edge_tts

async def one(it, sem):
    async with sem:
        if time.time() - start > BUDGET:
            return
        k = key(it['text'])
        tmp = os.path.join(TMP, k + '.raw.mp3')
        out = os.path.join(AUDIO, k + '.mp3')
        for attempt in range(3):
            try:
                com = edge_tts.Communicate(it['text'], VOICE, rate='+0%')
                await com.save(tmp)
                if os.path.getsize(tmp) > 600:
                    break
            except Exception as e:
                await asyncio.sleep(1.2 + attempt * 1.5 + random.random())
        else:
            async with lock:
                done['fail'] += 1
            return
        # إعادة ترميز: مونو 32kbps
        r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', '24000',
                            '-b:a', '32k', '-map_metadata', '-1', out], capture_output=True)
        if os.path.exists(tmp):
            os.remove(tmp)
        async with lock:
            if r.returncode == 0 and os.path.exists(out):
                done['ok'] += 1
            else:
                done['fail'] += 1

async def main():
    sem = asyncio.Semaphore(CONC)
    await asyncio.gather(*[one(it, sem) for it in todo])

asyncio.run(main())
left = len([it for it in items if not os.path.exists(os.path.join(AUDIO, key(it['text']) + '.mp3'))])
print(f'done_ok={done["ok"]} fail={done["fail"]} remaining={left} elapsed={time.time()-start:.0f}s', flush=True)
