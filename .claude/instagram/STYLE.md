# Reel style rules (apply to every new video)

## Logo (HUSL / PROGRAMMING)
Approved on 2026-12-10, moved lower on 2026-12-15 at the user's request (how-it-works reel). Use this exact size and spot on every reel:

```css
#logo { position:absolute; left:162px; top:1620px; transform-origin:0 0; transform:scale(.7); }
```

- 1080x1920 frame, logo SVG is 1080x140, so at scale .7 it is 756 px wide, centered (left 162).
- Sits under the captions, near the bottom, still clear of the story reply bar (bottom ~200 px).
- Don't go lower than top 1620 (logo bottom ~1718, just above the reply bar).
- Captions sit at top 1225 and the stage is 940 tall, so content uses the space down to the captions.

## Ending
- Every reel ends with the signature outro (see outro.md): link in bio, 4 quick questions, your program.
- Show the real quiz screens (reels/src/quiz/q1-q4.jpg) in a phone, fast: about 2.5 s for all 4, then "Your program is ready".

## Delivery
- Always send the finished video in chat as a download.
- Show stills first, render only after "Go".
