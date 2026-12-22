"""Hand-drawn strokes for "Kobe's". The brush lifts between strokes, like it does in photo 02.
Writes signature-path.json: `strokes` shape the finished signature, `reveal` is one continuous
path (strokes plus the lifted travel between them) that the hero animates once.
"""
import json
from pathlib import Path

strokes = [
    "M 172 96 C 150 214 116 352 84 530",  # K stem
    "M 396 104 C 322 178 236 264 148 322 C 216 352 306 430 362 522",  # K arm and leg
    "M 560 318 C 490 290 428 356 426 430 C 424 504 480 536 534 518 C 604 494 640 424 616 362 C 604 330 580 316 548 316",  # o
    "M 818 84 C 786 220 754 362 722 518 C 734 444 764 364 818 336 C 880 306 924 352 914 416 C 904 484 846 534 762 516",  # b
    "M 1022 436 C 1086 426 1168 400 1164 350 C 1158 300 1086 302 1048 358 C 1002 426 1006 504 1074 520 C 1118 530 1160 508 1192 476",  # e
    "M 1440 344 C 1400 298 1322 308 1316 356 C 1312 402 1416 404 1416 460 C 1414 518 1322 538 1268 496",  # s
    "M 1272 84 C 1268 126 1254 168 1230 206",  # apostrophe
]
reveal = " ".join([strokes[0], *(s.replace("M", "L", 1) for s in strokes[1:])])
out = Path(__file__).with_name("signature-path.json")
out.write_text(json.dumps({"viewBox": [1540, 640], "brush": 68, "strokes": strokes, "reveal": reveal}, indent=2) + "\n")
