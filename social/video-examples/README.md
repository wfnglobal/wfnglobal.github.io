# WFN video standard: worked example

"He Made It Again" (Dec 13, 2026), approved by Oladapo ("This is amazing").
Study it for the level of craft; do NOT reuse its object, setting or colours.

- `potter.c`: draws every frame (3D object, light, sky, hills) at 2x and pipes raw BGR.
- `potter_film.py`: text, watermark, intro, WFN sound, final encode.

Build from a scratch folder, not inside the repo:

    gcc -O3 -march=native -ffast-math -fopenmp <repo>/social/video-examples/potter.c -o potter -lm
    python3 <repo>/social/video-examples/potter_film.py preview   # check stills first
    python3 <repo>/social/video-examples/potter_film.py           # about 13 minutes on 2 cores

Needs numpy, opencv, cairocffi, ffmpeg.

What made it work: one large object with room around it; one change the viewer can
follow without being told; light that changes with the word (night to dawn); real
surface detail (rings, crack, glaze); few, large words.
