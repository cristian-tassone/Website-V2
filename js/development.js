// All copy is curated, static content. Only the captured builds are loaded, never old scripts.
const archiveClocks = {
  "first-wide": ["2026-10-31","1057"],
  "middle-wide": ["2026-11-15","1103"],
  "december-wide": ["2026-12-06","1109"],
  "console-wide": ["2026-12-21","1150"]
};

function renderArchiveClock(host, src) {
  host.querySelector(".archive-clock")?.remove();
  const file = src.split("/").pop().split(".")[0];
  const stamp = archiveClocks[file];
  if (!stamp) return;
  const day = new Date(stamp[0]+"T12:00:00");
  const label = DAYS[day.getDay()]+" "+(day.getMonth()+1)+"/"+day.getDate();
  const digits = [...stamp[1]].map((n,i)=>`<g transform="translate(${[816,867,949,1000][i]} 622) scale(.4)">
    ${[...DIGIT[n]].map(key=>{
      const [x,y,w,h]=SEG[key];
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
    }).join("")}</g>`).join("");
  const id = host.classList.contains("image-stage") ? "large-clock" : "small-clock-"+file;
  const striped = file==="first-wide";
  host.insertAdjacentHTML("beforeend",`<svg class="archive-clock" viewBox="0 0 1920 869" aria-hidden="true">
    <pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#f0f1f2"/>
      <rect y="2" width="4" height="2" fill="#56616b" opacity="${striped ? .16 : .09}"/>
    </pattern>
    <rect x="805" y="617" width="310" height="81" fill="url(#${id})"/>
    <rect x="825" y="722" width="270" height="62" fill="${striped?'url(#'+id+')':'#e6e7e9'}"/>
    <g fill="#a8adb1">${digits}<circle cx="927" cy="645" r="3.5"/><circle cx="927" cy="670" r="3.5"/>
      <text x="1060" y="685" font-size="29">PM</text></g>
    <text x="960" y="769" text-anchor="middle" fill="#9da4a9" font-size="46" font-weight="600">${label}</text>
  </svg>`);
}

function mountDevelopment(root) {
  const builds = [
    // Homepage snapshots from 463dc94, 6047b78, 32779d9 and Tinker respectively.
    ["Wix 2025", "wix2025-wide", "Wix 2025", "My first go at putting a portfolio together on Wix in 2025. A bit of a different look to what I’ve got now."],
    ["Wix", "wix-wide", "A more personal introduction", "Still using Wix, this time with a little more about myself on the homepage."],
    ["Jul 2026", "claude-wide", "The first Claude build", "I’d moved on from Wix at this point. My name took up half the screen and you could play around with the little floating buttons."],
    ["", "first-wide", "Five channels", "This is where the Wii idea came in. I still had seven spots to fill."],
    ["", "middle-wide", "Two more channels", "I had enough work from GameFace and uni to give each of them their own channel."],
    ["", "december-wide", "Every slot filled", "I’d filled all 12 spots by this stage, with Dreamteam and the Brady Series both getting a spot on the homepage."],
    ["", "console-wide", "A spot for the radio", "The Radio Player now sits next to the Plaza. I’ve kept the last spot free for whichever project I want to feature."]
  ];
  for (const build of builds) {
    const stamp = archiveClocks[build[1]];
    if (stamp) build[0] = new Date(stamp[0]+"T12:00:00").toLocaleDateString("en-AU",{month:"short",year:"numeric"});
  }
  const players = [
    ["Flower", "tune-1", "01 / The flower", "I really liked this one. You’d hover over each petal to hear a different genre, which was great until I tried it on my phone."],
    ["Books", "tune-2", "02 / The bookshelf", "I came across this bookshelf on OriginKit and replaced the book titles with genres. You could tap on a book to play the song."],
    ["Paper", "tune-3", "03 / Paper sleeves", "Another one from OriginKit. I liked how the artwork took up most of the screen and you could flick through the songs with your thumb."],
    ["Radio", "tune-4", "04 / The Radio Player", "Originally you’d drag the little red line to tune the radio. It took me a while to realise it made a lot more sense to move the dial underneath it."]
  ];
  const screenshot = file => "assets/development/" + file + ".webp";
  const stages = [
    {
      label: "Home", title: "Site inspiration",
      copy: "One of the things I struggled with when putting a portfolio together was working out where to put everything. I make music, I work in sports broadcasting and I enjoy making software in my spare time. The more I played around with the layout, the more I liked the idea of having a Wii Menu where you could pick a channel and go straight to whatever interested you.",
      media: reel("Homepage builds", builds)
    },
    {
      label: "Radio", title: "Four ways to play a song",
      copy: "The Radio Player was originally called Genre Playground. I wanted somewhere on the site where you could listen to little snippets of the different genres of music I make. I ended up making three completely different versions before the idea of having a radio even crossed my mind. You can still have a play around with all four of them here.",
      media: reel("Music player prototypes", players)
    },
    {
      label: "Themes", title: "Light and dark mode",
      copy: "I think you take for granted how many apps automatically switch to dark mode when your phone does. It was actually pretty easy to set up on here. What took a bit longer was going through the site and finding all the little things I’d missed. At one stage I was in the Plaza trying to work out why half the mouths in the character creator had lost their teeth.",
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
    const expand = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>';
    const caption = '<div class="dev-caption" aria-live="polite" aria-atomic="true"><b></b><p></p></div>';
    const screen = `<button type="button" class="dev-screen" aria-label="Enlarge ${label}">
      ${frames.map(([,file,title], i) => `<img draggable="false" loading="lazy" src="${screenshot(file)}" alt="${title}" aria-hidden="${!!i}">`).join("")}
      ${expand}
    </button>`;
    if (frames === builds) {
      // Positions match the two dotted trails, in percentages of the map.
      const tall = [[25,12],[75,12],[75,37],[25,37],[25,62],[75,62],[50,87]];
      const wide = [[12.5,23],[37.5,23],[62.5,23],[87.5,23],[75,71],[50,71],[25,71]];
      return `<div class="dev-reel dev-journey">
        ${screen}
        <div class="dev-map" role="group" aria-label="Explore the website versions">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M25 12 Q50 7 75 12 C104 12 104 37 75 37 Q50 32 25 37 C-4 37 -4 62 25 62 Q50 57 75 62 C105 62 96 87 50 87"/>
            <path d="M12.5 23 Q25 17 37.5 23 T62.5 23 T87.5 23 C102 23 102 71 75 71 Q62.5 65 50 71 T25 71"/>
          </svg>
          ${frames.map(([date,,title],i)=>`
            <div class="dev-stop" style="--x:${tall[i][0]}%;--y:${tall[i][1]}%;--mx:${wide[i][0]}%;--my:${wide[i][1]}%">
              <button type="button" aria-label="${date}: ${title}">
                <span class="dev-isle" aria-hidden="true">${i===frames.length-1?'<i>CT</i>':""}</span>
                <span class="dev-date">${date}</span>
              </button>
            </div>`).join("")}
          <span class="dev-traveller" aria-hidden="true"><i></i></span>
        </div>
        ${caption}</div>`;
    }
    return `<div class="dev-reel dev-receiver">
      ${screen}
      <div class="dev-dial">
        <div class="dev-glass" aria-hidden="true">
          <div class="dev-scale">
            ${Array.from({length:45},(_,i)=>{
              const tick = i-15;
              // Station labels already draw their own long tick.
              if (tick>=0 && tick<=15 && tick%5===0) return "";
              return `<i style="left:${tick*20}%"></i>`;
            }).join("")}
            ${frames.map((_,i)=>`<span style="left:${i*100}%">0${i+1}</span>`).join("")}
          </div>
        </div>
        <i aria-hidden="true"></i>
        <input type="range" min="0" max="3" step="1" aria-label="Tune to a player version">
      </div>
      <div class="dev-presets">${frames.map(([name])=>`<button type="button">${name}</button>`).join("")}</div>
      ${caption}
    </div>`;
  }

  root.innerHTML = `

    ${stages.map(({title, copy, media}, i) => `
      <section class="dev-step" aria-labelledby="dev-step-${i}">
        <div class="dev-copy">
          <span class="dev-number" aria-hidden="true">0${i+1}</span>
          <h2 id="dev-step-${i}" tabindex="-1">${title}</h2>
          <p>${copy}</p>
        </div>
        ${media}
      </section>`).join("")}
    <p class="dev-outro">I’ll add a few more bits and pieces here as I go.</p>
`;

  const steps = root.querySelectorAll(".dev-step");


  function bindReel(reel, frames) {
    const caption = reel.querySelector(".dev-caption");
    if (frames === players) reel.closest(".dev-step").querySelector(".dev-copy").append(caption);
    const visit = document.createElement("a");
    if (frames === players) {
      visit.className = "btn btn--sm";
      visit.textContent = "Visit →";
      visit.onclick = event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const archive = {
          player: current,
          home: Number(steps[0].querySelector(".dev-reel").dataset.index),
          offset: visit.getBoundingClientRect().top
        };
        history.replaceState({ ...history.state, archive }, "");
        history.pushState({ fromDevelopment: true }, "", visit.hash);
        draw();
      };
      caption.append(visit);
    }
    const screen = reel.querySelector(".dev-screen");
    const stops = reel.querySelectorAll(".dev-stop");
    const marker = reel.querySelector(".dev-traveller");
    const dial = reel.querySelector("input");
    const images = Array.from(screen.querySelectorAll("img"), (image,index) => {
      if (!marker) return image;
      // Composite the clock and its backdrop before applying any fade or zoom.
      const layer = document.createElement("span");
      layer.className = "dev-snapshot";
      image.replaceWith(layer);
      layer.append(image);
      image.removeAttribute("aria-hidden");
      renderArchiveClock(layer, screenshot(frames[index][1]));
      return layer;
    });
    const presets = reel.querySelectorAll(".dev-presets button");
    let current = -1;
    function travel(index) {
      const target = stops[index];
      const previous = Number(marker.dataset.stop);
      const start = marker.getBoundingClientRect();
      marker.getAnimations().forEach(a=>a.cancel());
      target.append(marker);
      marker.dataset.stop = index;
      stops.forEach((stop,n)=>stop.querySelector("button").setAttribute("aria-pressed",n===index));
      if (!Number.isInteger(previous) || REDUCED) return;
      const end = marker.getBoundingClientRect();
      const hops = Math.abs(index-previous);
      const keyframes = [];
      let x = start.left-end.left, y = start.top-end.top;
      const position = (dx,dy) => ({transform:`translate(${dx}px,${dy}px)`});
      keyframes.push(position(x,y));
      for (let n=1;n<=hops;n++) {
        const stop = stops[previous+Math.sign(index-previous)*n];
        const dx = stop.offsetLeft-target.offsetLeft;
        const dy = stop.offsetTop-target.offsetTop;
        for (let step=1;step<=10;step++) {
          const t = step/10;
          keyframes.push(position(x+(dx-x)*t,y+(dy-y)*t-11*Math.sin(Math.PI*t)));
        }
        x=dx; y=dy;
      }
      marker.animate(keyframes,{duration:Math.min(780,hops*230),easing:"ease-in-out"});
    }
    function select(index) {
      if (current === index || !frames[index]) return;
      if (current !== -1 && !REDUCED) {
        caption.getAnimations().forEach(a=>a.cancel());
        caption.animate([{opacity:.45,transform:"translateY(3px)"},{opacity:1,transform:"none"}],180);
        if (dial) {
          const direction = Math.sign(index-current);
          const noise = screen.querySelector(".dev-noise");
          noise.getAnimations().forEach(a=>a.cancel());
          noise.animate([
            {opacity:0,backgroundPosition:"0 0"},
            {opacity:.52,backgroundPosition:"55px 70px",offset:.22},
            {opacity:0,backgroundPosition:"160px -80px"}
          ],{duration:280,easing:"steps(12)"});
          // Retarget the transition from the current visual state on rapid changes.
          screen.style.setProperty("--shift",direction*3+"%");
          images.forEach((img,n)=>{
            if (n!==current && n!==index) img.removeAttribute("data-out");
          });
          images[current].setAttribute("data-out","");
          images[index].removeAttribute("data-out");
        }
      }
      current = index;
      reel.dataset.index = index;
      images.forEach((image,n)=>image.setAttribute("aria-hidden",n!==index));
      if (marker) {
        travel(index);
        screen.setAttribute("aria-label","Enlarge "+frames[index][2]);
      } else {
        dial.value = index;
        dial.setAttribute("aria-valuetext",frames[index][0]);
        dial.parentElement.style.setProperty("--station",index);
        presets.forEach((button,n)=>button.setAttribute("aria-pressed",n===index));
      }
      caption.querySelector("b").textContent = frames[index][2];
      caption.querySelector("p").textContent = frames[index][3];
      if (frames === players) {
        visit.href = "#/genre-playground/version-" + (index + 1);
        visit.setAttribute("aria-label", "Visit " + frames[index][0]);
      }
    }
    const enlarge = () => openImageGallery(
      frames.map(([,file,context]) => ({src:screenshot(file), context})),
      current, frames === players ? "Music player prototypes" : "Homepage builds"
    );
    screen.onclick = enlarge;
    if (marker) {
      stops.forEach((stop,index)=>{
        const button = stop.querySelector("button");
        button.onclick = () => select(index);
        button.onkeydown = e => {
          const delta = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
          if (!delta || !stops[index+delta]) return;
          e.preventDefault();
          select(index+delta);
          stops[index+delta].querySelector("button").focus({preventScroll:true});
        };
      });
    } else {
      screen.insertAdjacentHTML("beforeend",'<span class="dev-noise" aria-hidden="true"></span>');
      const face = dial.parentElement;
      let drag;
      const pitch = () => face.querySelector(".dev-scale").getBoundingClientRect().width;
      const clamp = n => Math.max(0,Math.min(frames.length-1,n));
      presets.forEach((button,index)=>button.onclick=()=>select(index));
      face.onpointerdown = e => {
        if (!e.isPrimary || e.button || drag) return;
        e.preventDefault();
        face.setPointerCapture(e.pointerId);
        const bounds = face.getBoundingClientRect();
        const step = pitch();
        const centre = bounds.left + bounds.width/2;
        const track = face.querySelector(".dev-scale").getBoundingClientRect();
        drag = {id:e.pointerId, x:e.clientX, step, centre, start:(centre-track.left)/step, moved:false};
      };
      face.onpointermove = e => {
        if (drag?.id !== e.pointerId) return;
        const dx = e.clientX-drag.x;
        if (!drag.moved && Math.abs(dx)<5) return;
        drag.moved = true;
        face.classList.add("tuning");
        const raw = drag.start-dx/drag.step;
        const value = clamp(raw);
        // Limit overtravel, then spring the tape back on release.
        const over = raw-value;
        const nearest = Math.round(value);
        if (Math.abs(value-current)>.54) select(nearest);
        face.style.setProperty("--station",value+over/(3+Math.abs(over)*5));
      };
      function release(e) {
        if (drag?.id !== e.pointerId) return;
        face.classList.remove("tuning");
        if (e.type==="pointerup") {
          const value = drag.moved ? drag.start+(drag.x-e.clientX)/drag.step
            : current+Math.round((e.clientX-drag.centre)/drag.step);
          select(clamp(Math.round(value)));
        }
        drag = null;
        face.style.setProperty("--station",current);
      }
      face.onpointerup = face.onpointercancel = face.onlostpointercapture = release;
      dial.oninput = () => select(dial.valueAsNumber);
    }
    select(history.state?.archive?.[frames === builds ? "home" : "player"] ?? 0);
  }
  bindReel(steps[0].querySelector(".dev-reel"), builds);
  bindReel(steps[1].querySelector(".dev-reel"), players);

  const compare = root.querySelector(".dev-pair input");
  compare.oninput = () => compare.parentElement.style.setProperty("--split", compare.value + "%");
}
