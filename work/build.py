"""Generate the two Selected Work pages with python3 work/build.py."""
from html import escape
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECTS = [
    dict(slug="robert-pape", img="dg-robert-pape.jpg", views="2M",
         title="Is World War 3 About to Begin?",
         alt="Decoded Genius with Robert Pape",
         yt="https://www.youtube.com/watch?v=e5oIZEmvtUY",
         ask="Decoded Genius wanted viewers to follow political scientist Robert Pape’s argument without losing sight of the conversation.",
         idea="I composited footage, data and text onto the studio wall behind the speakers. Each element appears as Pape brings it up, so viewers can see the evidence as he explains it."),
    dict(slug="ai-scientist", img="dg-ai-conscious.jpg", views="4.3M",
         title="After 2030, We’re Done",
         alt="No, AI Isn’t Conscious. It’s Actually Much Worse.",
         yt="https://www.youtube.com/watch?v=FS_hLDTDI1w",
         ask="Decoded Genius needed a way to illustrate an hour-long conversation about AI consciousness.",
         idea="I timed graphics on the studio wall to the guest’s words. The audience can follow an idea as it takes shape and still see both speakers react."),
]

PAGE = """<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} — Decoded Genius × Igor Michalik-Lipka</title>
  <meta name="description" content="{ask}">
  <link rel="canonical" href="https://michaliklipka.com/work/{slug}/">
  <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
  <script>
    try {{
      if (localStorage.getItem('igor-portfolio-theme') === 'light') document.documentElement.dataset.theme = 'light';
    }} catch {{}}
  </script>
  <link rel="stylesheet" href="../../assets/portfolio.css">
</head>
<body>
  <header>
    <nav aria-label="Main">
      <a class="home-mark" href="../../index.html#top" aria-label="Igor Michalik-Lipka, home">
        <svg viewBox="5 6 22 20" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 6h6l-7 20H5zm9 0h6l-7 20h-6z"/></svg>
      </a>
      <div class="nav-links">
        <a href="../../index.html#projects">Work</a>
        <a href="../../index.html#experience">Experience</a>
      </div>
      <a class="book" href="https://calendar.app.google/EAikFuzrUSNGPF1B8" target="_blank" rel="noopener">Book a call <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></a>
    </nav>
  </header>
  <main class="wrap project">
    <a class="link" href="../../index.html#projects"><span class="arrow" aria-hidden="true">←</span> Selected Work</a>
    <h1>{title}</h1>
    <p class="mono">Decoded Genius &nbsp; / &nbsp; VFX &nbsp; / &nbsp; {views} views</p>
    <div class="story">
      <a class="media" href="{yt}" target="_blank" rel="noopener">
        <img src="../../assets/{img}" alt="{alt}" width="960" height="540">
        <span class="link">Watch on YouTube <span class="arrow" aria-hidden="true">↗</span></span>
      </a>
      <div>
        <h2 class="mono section-label"><span class="idx">01</span> The brief</h2>
        <p>{ask}</p>
        <h2 class="mono section-label"><span class="idx">02</span> Inside the edit</h2>
        <p>{idea}</p>
      </div>
    </div>
    <div class="row next">
      <span class="mono">Next project</span>
      <a href="../{next_slug}/index.html">{next_title} <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </main>
  <footer>
    <div class="wrap row">
      <span>© <span id="year">2026</span> Igor Michalik-Lipka</span>
      <button id="theme" type="button" hidden>Light mode</button>
    </div>
  </footer>
  <script src="../../assets/portfolio.js"></script>
</body>
</html>
"""

for index, project in enumerate(PROJECTS):
    following = PROJECTS[(index + 1) % len(PROJECTS)]
    out = HERE / project["slug"] / "index.html"
    out.parent.mkdir(exist_ok=True)
    fields = {key: escape(value) for key, value in project.items()}
    out.write_text(PAGE.format(**fields, next_slug=following["slug"],
                               next_title=escape(following["title"])), encoding="utf-8")
    print("wrote", out.relative_to(HERE.parent))
