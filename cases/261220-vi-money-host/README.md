# Vietnamese host voice for Ủa Sao? (Mập, money explainers)

**Goal:** a free Vietnamese voice for Mập, the money channel's host: a curious, quick-witted young friend who asks
"Ủa sao…?" and answers with a number. The test asked whether a VieNeu preset should replace ZeroTTS `tiendat`.

**Text:** our own seven lines (82 syllables), written in Mập's voice for this test, never a real script:

> Ủa sao lương tăng mà bạn vẫn thấy nghèo đi? Mập tính thử nhé. Lương bạn tăng năm phần trăm một năm, nhưng tiền
> thuê nhà tăng tám phần trăm. Sau năm năm, tiền nhà từ một phần tư đã lên gần ba mươi phần trăm thu nhập. Không phải
> bạn tiêu hoang đâu, mà là tiền của bạn đang chạy chậm hơn giá cả. Vậy giữ tiền thế nào cho khỏi mất giá? Bạn nghĩ
> sao, comment cho Mập biết nhé!

## What was tried (2026-12-20)

| Engine | Voices | How |
| --- | --- | --- |
| VieNeu v3 Turbo | Adam bựa, Quốc Tuấn, Minh Đức, Phạm Tuyên, Xuân Vĩnh, Hải Đăng (love's voice, to judge whether two channels may share it) | atake's production recipe at +16% tempo, line by line |
| ZeroTTS | tiendat (today's money voice) | one call per line at +15%, the channel's setting |

Each line takes 5–8 VieNeu takes, so a 20 s sample took 6.5–11 CPU minutes.

Metrics are from this case's own script; they are not comparable with case 261207's motion and contrast, so those two
are left out.

## Outcome

The owner kept ZeroTTS `tiendat` at +15% on 2026-12-20 after hearing all six VieNeu presets beside it. atake's money
channel is unchanged; no VieNeu pack was registered for it.

## Licences

VieNeu v3 Turbo is Apache-2.0, commercial use of weights and generated audio allowed. ZeroTTS is MIT.
