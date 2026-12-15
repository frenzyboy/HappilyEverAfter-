# Voice Choices: Happily Ever After?

Free narrator and character voices picked for the comic videos.

| Role | Tool | Why |
|---|---|---|
| **Girl / female character voice** | Chatterbox (Resemble AI) | Very natural, with an emotion slider for soft or dramatic lines |
| **Narrator** | Piper | Clear, steady and calm, good for reading captions |
| **Male character voices** (Gab, Mark…) | Piper (a different male voice from the narrator) | Same tool as the narrator, but a different voice so people can tell who's talking |

---

## 1. Chatterbox: girl / female voice

**Test links**
- Main demo: https://huggingface.co/spaces/ResembleAI/Chatterbox
- Faster "Turbo" demo: https://huggingface.co/spaces/ResembleAI/chatterbox-turbo-demo
- Ready-made samples (just listen): https://resemble-ai.github.io/chatterbox_demopage/
- Model page: https://huggingface.co/ResembleAI/chatterbox

**Settings to try**
- **Exaggeration** slider: about 0.5 for normal lines; raise it toward 0.7 or higher for emotional moments.
- **CFG / pace** slider: lower it to about 0.3 if she talks too fast.
- You can upload a short clip of a female voice you like (one you have permission to use), and Chatterbox will copy that voice's style.

**License and notes**
- MIT license: free to use, including in monetized videos.
- Every file it makes has a hidden watermark from Resemble AI. You can't hear it.
- Slower to run than Piper.

**My pick (fill in after testing)**
- Voice or reference clip: ____________________
- Exaggeration: ______  CFG: ______

---

## 2. Piper: narrator and male voices

**Test links**
- Test page (type a line, pick a voice): https://tts.ai/voices/piper/

**What to look for**
- **Narrator:** a calm, clear voice that's easy to follow. A male voice keeps it consistent with Part 1.
- **Gab:** a younger-sounding male voice, different from the narrator.
- **Mark:** another male voice, different from both.

**License and notes**
- The Piper program itself is free, but **each voice has its own license**. Many voices are for personal, non-commercial use only.
- If you plan to monetize on YouTube or TikTok, check that the voice you pick allows commercial use. The test page marks voices that are "Personal and non-commercial use only".
- It runs offline and fast, and sounds a little flatter than Chatterbox or Kokoro.

**My picks (fill in after testing)**
- Narrator voice: ____________________
- Gab voice: ____________________
- Mark voice: ____________________

---

## Test line

Try the same line with every voice so you can compare them fairly:

> There was once a boy who lived alone.

For the girl voice, try a line with feeling:

> Hey… are you still there?

---

## To use these in the videos

Internet access must be on for Claude's workspace (Settings → Capabilities → Code execution → **Allow network egress**; on a Team or Enterprise plan, the organization owner changes this). Then start a **new chat**, add the `D:\Gab\ShortStory` folder, and say something like:

> Read D:\Gab\ShortStory\voice-choices.md and use those voices. Re-render Part 1 (16:9) and Part 2 (portrait 9:16 with the "Follow & share for more!" ending) with the real Adventurer avatars and fonts, narrated from script.md, and save them in D:\Gab\ShortStory\video. In your working copy only, set SHOW_APOLOGY to false in js/story/apology.js.

Domains to allow if using a custom list: `huggingface.co`, `pypi.org`, `files.pythonhosted.org`, `cdn.jsdelivr.net`, `fonts.googleapis.com`, `fonts.gstatic.com`, `github.com`
