// All copy is curated, static content. Only the captured builds are loaded, never old scripts.
function mountDevelopment(root) {
  const builds = [
    // Homepage snapshots from 463dc94, 6047b78, 32779d9 and Tinker respectively.
    ["2025", "wix2025-wide", "Wix 2025", "I put my name and three roles over a neon street scene. The idea was to set the mood before anyone clicked Explore."],
    ["Wix", "wix-wide", "A more personal introduction", "I stripped the colour back and used the space beside the silhouettes to introduce myself and explain what people would find inside."],
    ["13 Jul 2026 · 10:57 pm", "claude-wide", "The first Claude build", "I went in a completely different direction. My name took up half the screen and the categories became little floating buttons you could play with."],
    ["31 Oct 2026 · 5:11 pm", "first-wide", "Five channels", "Music, Video, Design, Sport and Software. I liked that you could see everything I was interested in before you’d read a word about me."],
    ["15 Nov 2026 · 11:03 pm", "middle-wide", "Two more channels", "University and GameFace got their own spaces. I could group projects by where I made them as well as what I made."],
    ["6 Dec 2026 · 11:09 pm", "december-wide", "Every slot filled", "The Plaza sat alongside the project channels. Dreamteam and the Brady Series could open directly from the home screen."],
    ["Current build", "console-wide", "A spot for the radio", "The Radio Player earned a permanent spot beside the Plaza. The last tile still takes you straight into a featured project."]
  ];
  const players = [
    ["Flower", "tune-1", "01 / The flower", "Each petal played a different genre. Hovering made sense with a mouse. On my phone I had to tap first to find out what I was tapping."],
    ["Books", "tune-2", "02 / The bookshelf", "I tried an OriginKit bookshelf. Every song got a title on a spine and you could pull a book out with one tap."],
    ["Paper", "tune-3", "03 / Paper sleeves", "Next I tried a crumpled paper carousel, also from OriginKit. Swiping put one track front and centre. I kept that full-screen feel."],
    ["Radio", "tune-4", "04 / The Radio Player", "I briefed Claude on a standalone radio, then worked with Codex to fit it into the site. My favourite change was fixing the red needle in place and moving the numbers underneath it."]
  ];
  const screenshot = file => "assets/development/" + file + ".webp";
  const stages = [
    {
      label: "Home", title: "Site inspiration",
      copy: "My early homepages were all about introducing myself, with a big photo, my name and a button to explore. With each version, I gave the work a little more room. The links became floating buttons, then colourful channels inspired by the Wii Menu. Eventually, you could see what I made before you’d even clicked anything.",
      media: reel("Homepage builds", builds)
    },
    {
      label: "Radio", title: "Four ways to play a song",
      copy: "This started as a little experiment called Genre Playground. The brief was simple: let people hear the different kinds of music I make. Then I tried it on my phone.",
      media: reel("Music player prototypes", players)
    },
    {
      label: "Themes", title: "Light and dark mode",
      copy: "I’ve always taken it for granted that apps switch to dark mode when my phone does. It wasn’t until I built my own site that I realised I had to tell it how to do that. The switch itself was surprisingly easy to set up. I spent more time getting the little things right, like making sure you could still see the teeth on a character’s smile.",
      media: `<div class="dev-compare">
        <div class="dev-pair">
          <img loading="lazy" src="${screenshot("theme-dark")}" alt="Plaza creator in dark mode">
          <img loading="lazy" src="${screenshot("theme-light")}" alt="Plaza creator in light mode">
          <span aria-hidden="true">‹ ›</span>
          <input type="range" min="0" max="100" value="50" aria-label="Compare light and dark mode">
        </div>
        <div class="dev-ends"><span>Light mode</span><span>Dark mode</span></div>
      </div>`
    },
  ];

  function reel(label, frames) {
    const labels = frames === builds ? ["Wix 2025", "Wix", "Claude", "Oct", "Nov", "Dec", "Now"] : null;
    return `<div class="dev-reel">
      <button type="button" class="dev-screen" aria-label="Enlarge ${label}">
        ${frames.map(([,file,title], i) => `<img loading="lazy" src="${screenshot(file)}" alt="${title}" aria-hidden="${!!i}">`).join("")}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>
      </button>
      <div class="dev-stops">${frames.map(([name], i) => `<button type="button" aria-pressed="${!i}">${labels ? labels[i] : name}</button>`).join("")}</div>
      <div class="dev-caption" aria-live="polite" aria-atomic="true"><b></b><p></p></div>
    </div>`;
  }

  root.innerHTML = `

    ${stages.map(({title, copy, quote, media}, i) => `
      <section class="dev-step" aria-labelledby="dev-step-${i}">
        <div class="dev-copy">
          <span class="dev-number" aria-hidden="true">0${i+1}</span>
          <h2 id="dev-step-${i}" tabindex="-1">${title}</h2>
          <p>${copy}</p>
          ${quote ? `<blockquote><b>From my prompts</b><span>“${quote}”</span></blockquote>` : ""}
        </div>
        ${media}
      </section>`).join("")}
    <p class="dev-outro">More behind-the-scenes updates coming soon.</p>
`;

  const steps = root.querySelectorAll(".dev-step");


  function bindReel(reel, frames) {
    const caption = reel.querySelector(".dev-caption");
    reel.closest(".dev-step").querySelector(".dev-copy").append(caption);
    const visit = document.createElement("a");
    if (frames === players) {
      visit.className = "btn btn--sm";
      visit.textContent = "Visit →";
      visit.onclick = event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const archive = {
          player: current,
          home: Number(steps[0].querySelector(".dev-stops [aria-pressed=true]").dataset.index),
          offset: visit.getBoundingClientRect().top
        };
        history.replaceState({ ...history.state, archive }, "");
        history.pushState({ fromDevelopment: true }, "", visit.hash);
        draw();
      };
      caption.append(visit);
    }
    const stops = reel.querySelectorAll(".dev-stops button");
    const images = reel.querySelectorAll(".dev-screen img");
    let current = -1;
    function select(index) {
      if (current === index) return;
      if (current !== -1 && !REDUCED) {
        caption.getAnimations().forEach(animation => animation.cancel());
        caption.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"none"}],
          {duration:260,easing:"ease-out"});
      }
      current = index;
      stops.forEach((button, n) => {
        button.setAttribute("aria-pressed", n === index);
        images[n].setAttribute("aria-hidden", n !== index);
      });
      caption.querySelector("b").textContent = frames[index][2];
      caption.querySelector("p").textContent = frames[index][3];
      if (frames === players) {
        visit.href = "#/genre-playground/version-" + (index + 1);
        visit.setAttribute("aria-label", "Visit " + frames[index][0]);
      }
    }
    stops.forEach((button, n) => {
      button.dataset.index = n;
      button.onclick = () => select(n);
    });
    reel.querySelector(".dev-screen").onclick = () => openImageGallery(
      frames.map(([,file,context]) => ({src:screenshot(file), context})),
      current, frames === players ? "Music player prototypes" : "Homepage builds"
    );
    select(history.state?.archive?.[frames === builds ? "home" : "player"] ?? 0);
  }
  bindReel(steps[0].querySelector(".dev-reel"), builds);
  bindReel(steps[1].querySelector(".dev-reel"), players);

  const compare = root.querySelector(".dev-pair input");
  compare.oninput = () => compare.parentElement.style.setProperty("--split", compare.value + "%");
}
