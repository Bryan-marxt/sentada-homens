"""copy text words aligned to whisper/eleven word times -> [(start,end,word)]"""
import json, re, difflib
def norm(w): return re.sub(r'[^a-z0-9$%]', '', w.lower().replace(',000', '000'))
def align(copy_text, timed):  # timed: [(s,e,w)]
    cw = copy_text.split(); tw = [norm(w) for _, _, w in timed]
    sm = difflib.SequenceMatcher(None, [norm(w) for w in cw], tw, autojunk=False)
    times = [None] * len(cw)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): times[a + k] = (timed[b + k][0], timed[b + k][1])
    # interpolate gaps
    i = 0
    while i < len(cw):
        if times[i] is None:
            j = i
            while j < len(cw) and times[j] is None: j += 1
            t0 = times[i - 1][1] if i > 0 else 0.0
            t1 = times[j][0] if j < len(cw) else (timed[-1][1])
            step = (t1 - t0) / (j - i)
            for k in range(i, j): times[k] = (t0 + step * (k - i), t0 + step * (k - i + 1))
            i = j
        else: i += 1
    return [(s, e, w) for (s, e), w in zip(times, cw)]
