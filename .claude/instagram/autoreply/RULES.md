# Auto-reply rules (Coach Nagi, @theahmadnagi)

Composio Instagram toolkit (account theahmadnagi). Tools:
- INSTAGRAM_GET_IG_MEDIA_COMMENTS (fields: id,text,username,timestamp,parent_id)
- INSTAGRAM_GET_IG_COMMENT_REPLIES (to see whether a comment already has a reply from theahmadnagi)
- INSTAGRAM_POST_IG_COMMENT_REPLIES

## Reels being watched
| Reel | ig_media_id | Watch until (UTC) |
|---|---|---|
| Cardio vs shawarma (AR) https://www.instagram.com/reel/DgNmkLzMF03/ | 18104924294421653 | 2026-11-27 17:15 |
| Rep count (AR) https://www.instagram.com/reel/DgIXd2XMwcK/ | 18389352808233464 | 2026-11-27 17:15 |

## Cadence
Every 15 minutes until 2026-11-26 19:15 UTC, then every 60 minutes until the watch-until time.
Each check: do the work, then schedule exactly one next check with send_later (cancel any other pending one first). After the last watch-until time, schedule nothing and send the user the final summary.

## Each check
1. For each reel, list top-level comments (no parent_id) not written by theahmadnagi.
2. Skip any comment that already has a reply from theahmadnagi (check its replies). This is the dedupe; no local log is needed.
3. Classify the rest:
   - REPLY: rep counts, team picks ("فريق المشاية/الحديد"), questions answered by the reel, praise, emoji, friend tags.
   - FLAG (do not reply, tell the user right away): negative/argumentative, insults, prices/coaching/program inquiries, injury/pain/medical, supplements/steroids, anything personal or unclear.
   - SKIP: spam, bots, links, promotions.
4. Replies: Egyptian Arabic (English if the comment is English), one line, under 120 characters, warm and direct in Coach Nagi's voice (see .claude/instagram/voice.md), at most one emoji. Only claims made in the reel. No numbers that are not in the reel. No promises.
   - Cardio reel examples: "فريق الحديد 💪" -> "اختيار صح 💪 والأكل هو الأساس"; "فريق المشاية" -> "حلو جداً 👌 بس ظبط الطبق الأول"; "طب أخس إزاي؟" -> "كُل أقل من اللي بتحرقه، وارفع حديد 💪"
   - Rep reel examples: "بلعب 10" -> "حلو جداً 💪 المهم آخر عدتين يبقوا صعبين بجد"
5. Report to the user only when something happened: replies sent (comment -> reply) and flagged comments with the reason. Quiet checks need no message.
