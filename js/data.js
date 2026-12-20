/* ============================================================
   CONTENT MODEL — Wii portfolio
   5 categories (the pills). Every project is one object.
   Add a project: push an object into PROJECTS with a `category`
   — it appears as a channel + gets a case-study page. Done.
   ============================================================ */

const SITE = {
  name: "Cristian Tassone",
  location: "Melbourne, Australia",
  email: "cristian.tassone02@gmail.com",
  resume: "",
  socials: [
    { label: "instagram", url: "https://www.instagram.com/cristiantassone" },
    { label: "instagram · music", url: "https://www.instagram.com/xaxtl/" },
    { label: "spotify", url: "https://open.spotify.com/artist/59bIufijCORHrxmHd6e5ta" },
    { label: "youtube", url: "https://www.youtube.com/@cristiantassone02" },
    { label: "linkedin", url: "https://www.linkedin.com/in/cristian-tassone-3a04a7218/" },
    { label: "facebook", url: "https://www.facebook.com/cristian.tassone.33" },
  ],
};

/* the 5 pills — g1/g2 are the channel-tile gradient (deep enough for
   white text, like the Forecast/News channels), accent drives the splash
   title + case-study page, icon is the channel artwork */
const ICONS = {
  music:    `<path d="M9 18V5.5l11-2V16"/><circle cx="6.2" cy="18" r="2.9"/><circle cx="17.2" cy="16" r="2.9"/>`,
  video:    `<rect x="2.2" y="4.4" width="19.6" height="15.2" rx="3"/><path d="M10 9.4v5.2l4.6-2.6z" fill="currentColor" stroke="none"/>`,
  design:   `<path d="M16.8 3.4a2.15 2.15 0 0 1 3.05 3.05L8.9 17.4 4.2 19l1.6-4.7z"/><path d="m15.2 5 3.05 3.05"/>`,
  sport:    `<ellipse cx="12" cy="12" rx="9.1" ry="5.6" transform="rotate(-38 12 12)"/><path d="M8.3 15.7 15.7 8.3"/><path d="m10.1 12.7 1.5 1.5M12.1 10.7l1.5 1.5"/>`,
  software: `<path d="M8.4 7.6 3.8 12l4.6 4.4"/><path d="M15.6 7.6 20.2 12l-4.6 4.4"/><path d="M13.6 5.4 10.4 18.6"/>`,
  university: `<path d="m2.5 9.2 9.5-5 9.5 5-9.5 5z"/><path d="M6.2 11.2v4.3c2.8 2 8.8 2 11.6 0v-4.3"/><path d="M21.5 9.3v6.1"/>`,
  gameface:   `<rect x="3" y="6" width="13.5" height="12" rx="2.2"/><path d="m16.5 10 4.5-2.6v9.2L16.5 14"/><circle cx="9.8" cy="12" r="2"/>`,
  data: `<path d="M4 19V9M10 19V5M15.5 19v-7M21 19V3"/><circle cx="4" cy="9" r="1.5"/><circle cx="10" cy="5" r="1.5"/><circle cx="15.5" cy="12" r="1.5"/><circle cx="21" cy="3" r="1.5"/>`,
  business: `<path d="M4 20V8.5h16V20M8.5 8.5V5h7v3.5M3 20h18M9 13h6"/>`,
  about: `<circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 20c.9-4 3.4-6 7.5-6s6.6 2 7.5 6"/>`,
  wave: `<path d="M5.3 10.2c0-4.5 2.6-7.1 6.7-7.1s6.7 2.6 6.7 7.1v2.1c0 5.1-2.7 8.6-6.7 8.6s-6.7-3.5-6.7-8.6z"/><path d="M5.4 10.5V8.7c0-3.5 2.8-5.6 6.6-5.6s6.6 2.1 6.6 5.6v1.8l-2.6-2.5-2.3 2.1-2.2-3-2.5 3-2.6-2.2z"/><path d="M8.7 13.5h.1M15.2 13.5h.1M9.1 16.6c1.8 1.2 4 1.2 5.8 0"/>`,
};

const CATEGORIES = {
  music:    { label: "Music",    tagline: "xaxtl · production · releases", g1: "#ff8352", g2: "#d02a12", accent: "#e2422a", icon: ICONS.music },
  video:    { label: "Video",    tagline: "films · edits · visualisers",   g1: "#7b95ff", g2: "#2540c4", accent: "#3f5fe4", icon: ICONS.video },
  design:   { label: "Design",   tagline: "cover art · visual identity",   g1: "#ad97ff", g2: "#6446cc", accent: "#7757dd", icon: ICONS.design },
  sport:    { label: "Sport",    tagline: "footy · content · analysis",    g1: "#a9dc3c", g2: "#3a8a0d", accent: "#52a018", icon: ICONS.sport },
  software: { label: "Software", tagline: "tools · builds",                g1: "#5ccbfc", g2: "#0f74cf", accent: "#1789da", icon: ICONS.software },
  university: { label: "University", tagline: "study · assignments · projects", g1: "#ffbf5d", g2: "#cf7814", accent: "#e7982c", icon: ICONS.university, layout: "split", projectSlots: ["tri6production", "buisness-assignments", "smartphone", "genre-composition", "juxtaposition", "movie-score"], introTitle: "Collarts (Australian College of the Arts)", introText: "I graduated from Collarts in 2023 with a Bachelor of Arts (Music Production), studying recording, mixing, mastering, sound design, live audio and the music industry. Throughout the course, I developed my skills using Logic Pro, Pro Tools and professional studio equipment, while learning more about critical listening, audio engineering and different approaches to music production.\n\nOne of the most valuable parts of my experience was the practical studio work, particularly the group assignments where we recorded musicians, collaborated on projects and learnt professional recording workflows. These sessions gave me a better understanding of how recording studios operate and the importance of working with others. Overall, Collarts helped strengthen my technical abilities, broaden my creativity and build confidence in my production skills.\n\nOn the left are six projects from my time at Collarts, from individual assignments to larger portfolio pieces, that achieved strong results and reflect the work I’m most proud of." },
  gameface: { label: "GameFace", tagline: "broadcast · sport · media", g1: "#f2769b", g2: "#aa2755", accent: "#d24373", icon: ICONS.gameface, layout: "split", projectSlots: [], introTitle: "Collarts (Australian College of the Arts)", introText: "I graduated from Collarts in 2023 with a Bachelor of Arts (Music Production), studying recording, mixing, mastering, sound design, live audio and the music industry. Throughout the course, I developed my skills using Logic Pro, Pro Tools and professional studio equipment, while learning more about critical listening, audio engineering and different approaches to music production.\n\nOne of the most valuable parts of my experience was the practical studio work, particularly the group assignments where we recorded musicians, collaborated on projects and learnt professional recording workflows. These sessions gave me a better understanding of how recording studios operate and the importance of working with others. Overall, Collarts helped strengthen my technical abilities, broaden my creativity and build confidence in my production skills.\n\nOn the left are six projects from my time at Collarts, from individual assignments to larger portfolio pieces, that achieved strong results and reflect the work I’m most proud of." },
  data: { label: "Data", tagline: "research · analysis · insights", g1: "#58c8b6", g2: "#087e76", accent: "#15998f", icon: ICONS.data },
  business: { label: "Business", tagline: "services · solutions · work", g1: "#f6a34f", g2: "#bd5e18", accent: "#db7c28", icon: ICONS.business },
  about: {
    label: "About",
    tagline: "the person behind the work",
    g1: "#8e9eae",
    g2: "#4d5d6d",
    accent: "#677989",
    icon: ICONS.about,
    layout: "split",
    projectSlots: ["skills-capabilities", "achievements", "career-ambitions", "contact-me", "experience", "resume"],
    introTitle: "Hi, I’m Cristian.",
    introText: "I’m a Melbourne-based creative who enjoys working where ideas, technology and storytelling overlap. My work moves between music production, video, design, sports media, data analysis and the custom tools that help bring those things together.\n\nI’m at my best when I can take an idea from a rough concept through to something useful, whether that means producing a track, filming a story, creating a graphic, analysing a game or building software to solve a problem. I like learning by making, experimenting with new tools and finding practical ways to improve a process.\n\nThis portfolio is a snapshot of the work I’ve made so far and the direction I want to keep heading in. The tiles on the left cover the skills, experience and goals that sit behind the projects across the rest of the site."
  },
  wave: { label: "The Plaza", tagline: "create a character · join the crowd", g1: "#65bbed", g2: "#2b71c0", accent: "#3f94d1", icon: ICONS.wave },
};
/* Business is intentionally retained in the data, but temporarily hidden from the home channel screen. */
CATEGORIES["genre-playground"] = { label: "Radio Player", tagline: "", g1: "#bd9df3", g2: "#6942a5", accent: "#8858c8", icon: '<rect x="2.5" y="8" width="19" height="12.5" rx="2.6"/><path d="M5.5 8 15 3m-.8 9.5a1.65 1.65 0 0 1 3.3 0c0 1.25-1.65 1.5-1.65 2.65"/><circle cx="8" cy="14.25" r="2.4"/><circle cx="15.85" cy="17.6" r=".75" fill="currentColor" stroke="none"/>' };
const CATEGORY_ORDER = ["music", "video", "software", "sport", "data", "university", "gameface", "design", "wave", "genre-playground", "about"];
const CHANNEL_PROJECT_ORDER = {
  music: ["xaxtl", "nastrokid", "khaled-rohaim", "ai-reimagined", "music-distribution", "lyric-synchronisation", "acoustic-sessions", "song-second-life", "movie-score", "genre-composition", "tri6production", "xaxtl-2"],
  design: ["cover-art", "local-footy-hub-graphics", "map-posters", "music-posters", "visualisers"],
  sport: ["local-footy-hub", "sport-filming", "mpfnl-footy-show", "grand-final-coverage", "commentary-support", "multi-sport-experience"],
  software: ["scorebug", "dreamteam", "c95-exchange", "gf-studio", "footyarch", "stat-deck", "pound-for-pound-website", "live-ladder", "how2win-analyser", "portfolio"],
  data: ["data-extraction", "match-analysis", "how2win-analyser", "fixture-difficulty", "stat-indexes", "data-visualisation", "pound-for-pound-website", "live-ladder"],
  business: ["broadcast-solutions", "custom-software", "music-services", "creative-services", "business-case-studies", "work-with-me"],
  about: ["skills-capabilities", "achievements", "career-ambitions", "contact-me", "experience", "resume"],
};

/* GameFace is a curated work channel: these pages still retain their
   original home channels, but are surfaced here as the strongest examples
   of the work I do with GameFace. */
Object.assign(CATEGORIES.gameface, {
  projectSlots: ["local-footy-hub", "mpfnl-footy-show", "sport-filming", "scorebug", "stat-deck", "gf-studio"],
  introTitle: "GameFace Media",
  introText: "GameFace is where I put a broad mix of creative and technical skills into practice across local sport. My work spans live broadcasts, camera operation, studio production, graphics, statistics and the tools that support all of it.\n\nI enjoy the variety of the role, moving between game-day production, content creation and software or data projects depending on what the team needs. It has given me a practical understanding of how a sports-media operation comes together, from the setup before an event through to the finished content people see afterwards.\n\nThe six projects here are a snapshot of that work, covering the broadcasts, graphics, analysis and systems I have helped create for GameFace."
});

/* ------------------------------------------------------------
   PROJECTS — uniform shape, rendered identically everywhere.
   cover: image path, or null → gradient channel in category color
   ------------------------------------------------------------ */
const PROJECTS = [

  /* ================= MUSIC ================= */
  {
    slug: "lyric-synchronisation",
    title: "Lyric Sync",
    tileTitle: "Lyric Sync",
    category: "music",
    year: "2020",
    client: "admin",
    role: "admin",
    context: "Synchronising lyrics to my music releases across Spotify and other streaming platforms.",
    cover: "assets/loops/lyric-synchronisation-hero.mp4",
    body: ["As part of releasing music, I synchronise lyrics to my songs to create a more engaging and interactive listening experience across streaming platforms."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "Lyric synchronisation", text: "As part of the music release process, I like to take the extra step of synchronising lyrics to my songs so listeners can follow along in real time on platforms such as Spotify. Although it's a relatively small part of releasing music, I think it adds another layer of engagement to a song and contributes to a more complete listening experience. The process involves carefully timing each line to match the vocal delivery, taking into consideration the phrasing, rhythm and pacing of the song." },
      { type: "media", kind: "image", url: "assets/lyric-synchronisation-image-3.jpg", text: "Synced lyrics appear on streaming services" },
      { type: "story", title: "Lyric videos", text: "Alongside synchronising lyrics for streaming platforms, I also create lyric videos using Final Cut Pro. This allows me to combine my music production and video editing skills, experimenting with typography, animations and visual styles that complement the sound and feel of each song." },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=WLhzalJM6Lc&pp=ygUFeGF4dGw%3D", text: "A trippy lyric video I made" },
    ],
  },
  {
    slug: "acoustic-sessions",
    title: "Acoustic Sessions",
    tileTitle: "Acoustic Sessions",
    category: "music",
    year: "2026",
    client: "personal",
    role: "producer",
    cover: "assets/loops/acoustic-sessions-hero.mp4",
    context: "An ongoing exploration of acoustic music production through both traditional studio recording and AI-assisted experimentation.",
    body: ["Acoustic Sessions is a collection of projects where I take a more stripped-back approach to music production. The project explores two very different workflows, with a particular focus on recording, mixing, mastering and creating natural-sounding acoustic music."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "Studio sessions", text: "I'm revisiting a song I made a few years ago and building a new instrumental around a live acoustic guitar performance from a mate. This is the kind of studio work I love: shaping the arrangement with the player, finding the right microphone position and capturing a take that gives me something to build the mix around. I draw on the recording techniques I learnt at university, from getting the tone right at the source to deciding how much processing the performance actually needs. When I mix and master a recording like this, I'm listening for a clear, balanced sound that keeps the dynamics, texture and feel of the original take." },
      { type: "media", kind: "spotify", url: "", text: "That song is coming soon..." },
      { type: "story", title: 'AI acoustic "sessions"', text: "AI is a negative buzzword in the creative industry, particularly when it comes to music, and understandably so. However, for me, these projects were more of an exercise to challenge my mixing and mastering abilities. My most successful one involved recreating an existing acoustic cover using an AI-generated Olivia Rodrigo vocal. This left me with just two audio tracks to work with, a guitar and a vocal. Having fewer audio tracks doesn't necessarily make a song easier to mix and master. I'd argue that it can sometimes be harder because there's nowhere to hide imperfections, and there's a much greater emphasis on getting every little detail right. A lot of the enjoyment for me came from seeing how natural and realistic I could make the recording sound through my own mixing and mastering. I've experimented with a few other artists and songs with varying degrees of success, but ultimately, it's just a bit of fun and another way for me to exercise my skills as an audio engineer. I am making zero dollars from the AI music too so." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/1ZMo85hv42v38Bb2SLOixW", text: "So the only AI here, is the converted vocal" },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=6pmouy4GQXo&pp=ygUfdGhlIG5pZ2h0IHdlIG1ldCBhY291c3RpYyBjb3ZlctIHCQmoCAGHKiGM7w%3D%3D", text: "The source" },
    ],
  },
  {
    slug: "music-distribution",
    title: "Music Distribution",
    category: "music",
    year: "2020",
    role: "Admin",
    client: "Various",
    context: "Managing independent music releases from distribution and quality checks through to catalogue upkeep and audience analysis.",
    cover: "assets/loops/music-distribution-hero.mp4",
    pageModules: [
      { type: "overview", copy: "There’s a fair bit of work that goes into getting music onto streaming platforms beyond simply uploading a song. Over the years, I’ve independently managed numerous releases for myself and Nastrokid. The process involves preparing audio and artwork deliverables, meeting technical file specifications and managing metadata, artist information, contributor credits and copyright details." },
      { type: "story", title: "Release Management", text: "Having gone through this process numerous times, I’ve developed an efficient workflow for preparing, reviewing and submitting releases. This includes conducting the necessary data and quality checks, scheduling releases and accounting for approval times. I also manage the post-release side of things, including catalogue management, lyric synchronisation and ensuring releases are correctly presented across streaming platforms." },
      { type: "media", kind: "image", url: "assets/music-distribution-image-3.png", text: "Screenshot of the distribution software" },
      { type: "story", title: "Spotify for Artists", text: "I use Spotify for Artists to monitor the performance of my releases and gain a better understanding of my audience. The platform gives me access to a range of data, including streams, listeners, followers, saves, playlist additions and audience demographics. I particularly enjoy looking at where in the world people are listening, how they’re discovering my music and how individual releases perform over time. Given my interest in data and statistics, it’s another aspect of releasing music that I genuinely enjoy." },
      { type: "media", kind: "image", url: "assets/music-distribution-image-5.jpg", text: "Spotify for Artists app! Where I can see my listening data" },
    ],
  },
  {
    slug: "xaxtl-2",
    hidden: true,
    draftOnly: true,
    title: "Xaxtl 2",
    tileTitle: "Xaxtl 2",
    category: "music",
    year: "2020–present",
    client: "Personal",
    role: "Artist · Producer · Audio Engineer",
    context: "My personal music project and creative outlet for experimenting with sound.",
    body: ["XAXTL is the artist name I release my own music under. It's an opportunity for me to explore different production styles, experiment with sounds and make music without having to conform to a particular brief or creative direction."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "Thirty seconds", text: "In 2021, an unreleased Juice WRLD song leaked online. I listened to about 30 seconds of it and immediately knew that was the kind of music I wanted to make. That song would eventually be officially released as Party By Myself. I was particularly fascinated by the way Juice WRLD's vocals were mixed and processed, the beautiful reverbs and the sense of space they created. No other song has had as much influence on the music I make today." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/0rAXLQ7JgPek5Wll0AXBMb", text: "Probably the single biggest influence on the music I make." },
      { type: "story", title: "Musical inspiration", text: "One of my biggest inspirations as a music producer is Rex Kudo. I've always been drawn to his sound selection and production style, particularly his slower, atmospheric instrumentals. A lot of the time when I'm listening to music, I find myself paying more attention to what's happening behind the vocals than the vocals themselves, picking apart individual instruments, listening to how they're processed and thinking about how I could achieve something similar in my own productions." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/3ATYEwUKUDn6IotwlfVaSl", text: "An example of the instrumentation and production style that inspires me." },
      { type: "story", title: "Putting inspiration into practice", text: "That influence is particularly prevalent throughout my work with Nastrokid. I've spent countless hours experimenting with vocal processing, reverb, delay and automation to achieve that same sense of space and atmosphere. Outros are one of my favourite places to experiment with these techniques, as they give me a little more creative freedom to manipulate the vocals and instrumental. The following two songs are particularly good examples of this." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/4d8H8FNBlt51FkKUMQuyDu", text: "Listen to the vocal processing towards the end of Doubts." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/4kE8oUPFehsarvPh8SpKaG", text: "Another example of that influence, particularly in the outro." },
      { type: "story", title: "Less is more", text: "One of my favourite challenges as a producer is making instrumentals without drums. Keeping a track interesting from start to finish is one of the harder aspects of producing music, and one of the easiest ways to introduce variation is to bring drums in and out. Removing that option forces me to get a little more creative with my arrangements, manipulating samples, automating effects and finding other ways to maintain the listener's interest." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/50xi6cuD8vtd0XEII03SQc", text: "Who needs drums anyway?" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/5K1C6u10mMXZF0O23DBBnN", text: "Another example of keeping an instrumental interesting without drums." },
      { type: "story", title: "My creative process", text: "Most of my ideas start with me opening Logic Pro and playing around with different software instruments. I'll usually find a sound I like and start building around it, layering instruments and incorporating samples until something begins to take shape. I particularly enjoy experimenting with how different sounds interact with one another, often spending just as much time manipulating a sound as I do writing the music itself." },
      { type: "media", kind: "image", url: "assets/xaxtl-image-4.png", text: "A look inside one of my Logic Pro sessions." },
      { type: "gallery", items: [
        { src: "assets/xaxtl-gallery-7-1.jpg", context: "Logic session" },
        { src: "assets/xaxtl-gallery-7-2.jpg", context: "Logic session" },
        { src: "assets/xaxtl-gallery-7-4.png", context: "In the studio" },
      ] },
    ],
  },
  {
    slug: "xaxtl",
    title: "xaxtl",
    tileTitle: "xaxtl",
    category: "music",
    year: "2022 — now",
    role: "artist",
    client: "independent",
    context: "My personal music project, where I explore different sounds, experiment with production techniques and create music under the name xaxtl.",
    cover: "assets/xaxtl-hero.gif",
    tileMedia: "assets/xaxtl-hero.gif",
    body: ["xaxtl is where I get to make music entirely on my own terms, without having to stick to a particular genre or sound. It's an outlet for experimenting with different ideas, influences and production styles, and seeing where they take me."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/embed/artist/59bIufijCORHrxmHd6e5ta", text: "My top songs on Spotify." },
      { type: "story", title: "My style", text: "My main sound sits somewhere between halftime, downtempo and experimental electronic music, with thick, rolling basses, deep distorted textures and fluttery, delicate melodies. I love the contrast between heavy, gritty low-end and softer, more beautiful sounds, often using atmospheric textures and chopped vocals to create something nostalgic, dreamy and sometimes a little dark. I'm also drawn to longer songs, where the challenge is keeping things interesting as the track progresses. I tend to avoid drums because I find they're often the easiest way to introduce energy or change, so I like challenging myself to create that movement through melodies, textures and other elements instead. A lot of my music ends up being completely drumless for that reason." },
      { type: "media", kind: "image", url: "assets/xaxtl-image-4.png", text: "I use Logic Pro to produce my music. Here is a track from last year." },
      { type: "media", kind: "youtube", url: "https://youtu.be/WLhzalJM6Lc?si=uEp7x1jgM42Y5u_H", text: "A lyric video I made for a song I produced with Nastrokid." },
      { type: "story", title: "Creative process", text: "When it comes to making music, I enjoy experimenting just as much as the finished product. I like playing around with different sounds, effects and arrangements, sometimes spending ages on a single element just to see what I can turn it into. I don't really follow traditional song structures either, and prefer letting a track develop naturally rather than forcing it into a particular format. I also release my music on Spotify, not because I'm trying to make money from it, but simply because I enjoy creating music and having somewhere to share it with others." },
      { type: "gallery", items: [
        { src: "assets/xaxtl-gallery-7-1.jpg", context: "Logic session" },
        { src: "assets/xaxtl-gallery-7-2.jpg", context: "Logic session" },
        { src: "assets/xaxtl-gallery-7-4.png", context: "In the studio" },
      ] },
      { type: "media", kind: "image", url: "assets/xaxtl-image-8.png", text: "Too often I make a song, and feel like it's just so serious and emotive. So to compensate, I make album covers that are clearly a piss-take." },
      { type: "story", title: "Read more", text: "Explore more about the projects I'm working on with the links below." },
      { type: "links", items: [
        { label: "AI Reimagined", url: "#/music/ai-reimagined", sameTab: true },
        { label: "Second Life", url: "#/music/song-second-life", sameTab: true },
        { label: "Nastrokid", url: "#/music/nastrokid", sameTab: true },
      ] },
    ],
    credits: [],
  },
  {
    slug: "ai-reimagined",
    title: "AI Reimagined",
    category: "music",
    year: "2024 — now",
    role: "production",
    client: "self-initiated series",
    context: "Existing songs rebuilt from the ground up, with AI-performed vocals and completely new production.",
    cover: "assets/ai-reimagined-hero.gif",
    gallery: ["assets/snooze-alt.jpg", "assets/reimagined-duo.jpg"],
    embed: "https://open.spotify.com/playlist/5Pfzss77aATVEaoqayUDfH?si=OWUMbvaeRDWZwoAe_j6vuw",
    embedNote: "Listen to the released songs that are part of this series here!",
    body: ["This series reimagines existing songs with new vocals and completely new production. It allows me to have the creative freedom to make new music, whilst still having the familiarity of recognisable vocals and artists."],
    storyModules: [{
      title: "About the series",
      text: "The inspiration behind this series is having the creative freedom to work with familiar songs and artists, but completely reimagine how they sound.\n\nThe process starts with an existing song, whether it's released or unreleased. I extract the original vocals and run them through AI to change the artist's voice. From there, I take the new acapella into Logic Pro and build an entirely new instrumental around it.\n\nOne of my favourite things about doing this is experimenting with different genres and vibes. I might take a really up-tempo, rap-heavy song and completely slow it down, remove the drums and turn it into something more atmospheric. I like seeing how differently a song can feel when you change everything around the vocals.\n\nOne example is my track 'IT'S OK', where I challenged myself to create an entire song without using any drums. Instead, I used heavily processed vocals as instruments, turning them into background pads, atmospheric textures and other sounds to build the instrumental.\n\nI think it's easy to brush these projects aside because AI is involved, but in reality, AI only makes up a tiny part of the process, probably around 5%. It's really just used to change the voice. All the vocal processing, production, and instruments are created by me from scratch.\n\nAt the end of the day, it's just a fun creative exercise that I enjoy doing. I don't make any money from these tracks, and while they're currently on Spotify, I'm aware that there are potential copyright and licensing issues with having them there. For me, it's simply a hobby and another way to experiment with music production.",
    }],
    credits: [["production & conversion pipeline", "Cristian Tassone"]],
  },
  {
    slug: "nastrokid",
    title: "Nastrokid",
    category: "music",
    year: "2024–2025",
    role: "producer",
    client: "Nastrokid",
    context: "My close mate who I often make music alongside.",
    cover: "assets/loops/nastrokid-hero.mp4",
    tileMedia: "assets/loops/nastrokid-hero.mp4",
    body: ["Nastrokid is a Melbourne-based melodic rapper-singer with pop-inspired production. What sets him apart from other artists is the high standards he sets for himself when it comes to the presentation and creation of his music."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/embed/artist/29UzBHtEV38CwhVRtvZ4lP?utm_source=generator&theme=0&si=7cb561bddd264bb1", text: "Listen to his most popular tracks here." },
      { type: "story", title: "My role in his music", text: "Nastrokid is one of my great mates, and I've been involved in his music journey for a while now. I mix and master all his songs and demos, produce beats for him, find beats on YouTube, and sometimes even help out with lyrics.\n\nBeyond the music itself, I also help with the creative direction of his projects, from coming up with the name of his EP to creating visuals and helping with promotion. It's not really a formal role, more just two mates working together to make music and bring ideas to life.\n\nHe's also had a few achievements along the way, including radio play on 2Triple RRR, a few YouTubers reacting to his music, and some solid streaming numbers. His track By Your Side has reached over 1,500 streams, while Find You has passed 1,300. He also featured on Melbourne artist Silas GaYe's track Cant Go, appearing in the music video as well. It's been pretty cool seeing his music reach new people and getting to be involved in the process." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/album/3NODDyIZ0RgfJglCtncIIS?si=X0qHqLT_QJedIa3ev0DZ-A", text: "The first real piece of recognition that was 2+ years in the making" },
      { type: "gallery", items: ["assets/nastrokid-gallery-1.png", "assets/nastrokid-gallery-2.png", "assets/nastrokid-gallery-3.jpg"] },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/54UdP9AyyMaYZ8GPIcnEni?si=76de13cd90164123", text: "His biggest song that I had a major part in production wise." },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=AmTdjxsC5fg&pp=ygUJbmFzdHJva2lk", text: "The song he got featured on with Melbourne based rapper 'SILAS GaYe'. My role in this was mixing Nastrokid's vocals." },
      { type: "media", kind: "youtube", url: "https://youtu.be/wX44x0Ce9sg", text: "BTS video I filmed on set of the music video" },
    ],
    credits: [],
  },
  {
    slug: "one-and-only-music-video",
    title: "One & Only",
    tileTitle: "One & Only Music Video",
    category: "video",
    year: "2024",
    role: "director · editor · videographer",
    client: "Nastrokid",
    context: "A music video I filmed and edited for Nastrokid's single 'One & Only', while also contributing to the song's production and creative direction.",
    cover: "assets/one-and-only-music-video-hero.gif",
    body: ["Made fresh out of high school, we filmed the video at local landmarks around our local area. The unique song structure is what set it apart from other ones in its genre. The video is approaching 1,000 views."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=6OoxRFCOCnk&pp=0gcJCccHAYcqIYzv", text: "Shot over two days in and around Berwick, Victoria" },
      { type: "story", title: "The editing room", text: "I used Final Cut Pro to edit the music video, experimenting with a range of effects and editing techniques, including keyframing, speed ramping, layered effects, and beat-synced visuals and transitions. A big part of the editing process was making sure the visuals worked alongside the music, timing cuts, effects and transitions to certain parts of the song. I also played around with different speeds, layering effects on top of each other and using keyframes to create movement within shots.\n\nUnfortunately, because the video is now nearing six years old, I no longer have the original project files or raw footage. This means I can't show screenshots of the editing timeline or give a proper behind-the-scenes look at how everything was put together. However, the finished music video is still available to watch, and it's a pretty good example of the different editing techniques I was experimenting with at the time." },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/track/3ZIOHfzhwdxnOapNuNcFfj?si=5bf57fa25df14e4a", text: "Chorus, verse, bridge, verse, chorus!" },
    ],
    credits: [],
  },
  {
    slug: "khaled-rohaim",
    title: "Khaled Rohaim",
    tileTitle: "Khaled Rohaim — EP",
    category: "music",
    year: "2023",
    role: "executive producer · creative director",
    client: "Nastrokid",
    context: "An EP I worked on with Nastrokid, contributing to its production, creative direction and release.",
    cover: "assets/khaled-rohaim-hero.gif",
    body: ["I worked alongside my mate Nastrokid on his EP Khaled Rohaim, helping with the creative direction, production, mixing, mastering and promotion. The project was named after an Australian music producer we hoped to catch the attention of, and one of our biggest highlights was getting played on Triple R radio."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/album/3k8ZZE23Rnued4ed5gDU4K?si=_nldUCdsSmGl-cUT7v7XEg", text: "Listen and view the original project here" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/album/3NODDyIZ0RgfJglCtncIIS?si=3WYjxltSTL2FTp6YMCE7Jw", text: "Listen to the 2RRR Radio spot here!" },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/shorts/DyzrjgxEUAY", text: "Quickly view and listen the tracklist here" },
      { type: "story", title: "About the project", text: "Nastrokid is one of my great mates, and we've worked on music together for a while. For this EP, my role was mainly helping with the creative direction and shaping the overall style of the project. It wasn't really a managerial role, more just having creative input as a mate and helping bring everything together.\n\nOn the production side, I mixed and mastered the tracks, as well as producing the instrumentals for 'Hidden Feelings', 'Simulation' and the outro track, completely from scratch. Most of the other songs were made using beats from YouTube.\n\nI also helped with the release itself, creating visuals and promotional content to help get the music out there.\n\nOne of my biggest contributions to the project was actually coming up with the project name, 'Khaled Rohaim'. Khaled Rohaim is an Australian music producer who makes music in a similar style to what we were creating. The idea was pretty simple. Rather than releasing just another EP and messaging him asking to listen, we thought naming the entire project after him might be a better way to catch his attention.\n\nIn theory, we thought it was a great idea, and we had pretty high hopes for it. Unfortunately, his response wasn't quite what we were hoping for, and he wasn't particularly appreciative of the gesture, to say the least.\n\nDespite that, one of the biggest highlights of the project was getting our music played on Triple R, a Melbourne radio station. It was a pretty cool achievement and something we were both really happy with.\n\nOverall, it was a fun project to be involved in, especially getting to contribute to so many different parts of the process, from the initial creative direction and production through to the final release and promotion." },
    ],
  },
  {
    slug: "song-second-life",
    title: "Second Life Series",
    tileTitle: "Second Life Series",
    category: "music",
    year: "2024 — now",
    role: "production",
    client: "self-initiated series",
    context: "Unreleased songs that deserve to be heard, reimagined in my style and given a release.",
    cover: "assets/song-second-life-hero.gif",
    body: ["Second Life takes unreleased tracks and reimagines them in my own style. I've done this mostly with Nastrokid, a friend of mine, taking his older songs and giving them a new sound with completely reworked production."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "spotify", url: "https://open.spotify.com/playlist/4mx1xHe1R1SeuptT5MC1o9?si=9nwVnjzSSNiJahWEUKdJGA", text: "Listen to the released songs here!" },
      { type: "story", title: "About the series", text: "Song Second Life is a series where I take existing songs that never quite made the cut and give them a second life through completely new production.\n\nThe idea came about through my mate Nastrokid, who has made a bunch of songs over the years, with a few that never ended up being released. Rather than letting those songs go to waste, I decided to take the original vocals and build something new around them.\n\nThe process is pretty similar to my AI Reimagined series, except there's no AI involved. I take the existing vocals, create an entirely new instrumental and experiment with different genres, sounds and vibes. Sometimes that means completely changing the feel of a song from what it was originally intended to be.\n\nFor me, it's another fun creative exercise. I enjoy seeing how much a song can change just by reworking the production behind it, while still keeping the original vocals and lyrics intact. It's also a way to give songs that might have otherwise been forgotten another chance to be heard." },
      { type: "gallery", items: [
        { src: "assets/song-second-life-gallery-4-1.jpg", context: "Logic Pro session" },
        { src: "assets/song-second-life-gallery-4-2.jpg", context: "Logic Pro session" },
      ] },
    ],
    credits: [["production · artwork", "Cristian Tassone"]],
  },
  {
    slug: "movie-score",
    title: "Movie Score",
    category: "music",
    year: "2022",
    role: "producer",
    client: "University Assignment",
    context: "Assigned a silent short film, I created an original musical score to bring it to life.",
    cover: "assets/movie-score-hero.gif",
    youtube: "https://youtu.be/4OAK7cZP1gY?si=yS8cy974qYTD7Fuy",
    youtubeHeading: "Built track by track",
    youtubeNote: "The score consisted of over 30 tracks and took nearly a month to perfect.",
    body: [
      "Using Logic Pro, this completely original score was made entirely from software instruments — in other words, just me and my computer.",
      "I had never made a piece that did not fit a traditional 4/4 time, which I expected to be difficult with a film's many moving parts. Luckily, it came together well and received a 95% grade.",
    ],
    credits: [["original score · production", "Cristian Tassone"]],
  },

  /* ================= VIDEO ================= */
  {
    slug: "brady-series",
    title: "Brady Series",
    tileTitle: "Brady Series",
    category: "video",
    year: "2026",
    role: "editor · videographer",
    client: "Brady Niezgodka",
    context: "A series of fight-day videos I've filmed and edited for amateur 3-0 fighter Brady Niezgodka, documenting the early stages of his career.",
    cover: "assets/brady-series-hero.gif",
    body: ["Brady Niezgodka is one of my great mates and an absolute weapon. I've been documenting his early journey, capturing everything from the pre-fight preparation to the fights themselves, and turning the footage into videos for his socials. Each video has its own style, as I try to experiment with different editing techniques rather than making the same video every time."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "The process", text: "For his first two fights, I've been there with a camera, following him around in the rooms before the fight, capturing the preparation, and then filming from the audience during the fight itself. Afterwards, I take all the footage home and turn it into a vlog or short video that he can share on his socials.\n\nOne thing I've really tried to do with these videos is make each one feel different. At the end of the day, every fight follows a pretty similar routine, with the preparation, getting strapped up, the walkout and the fight itself. So I've tried to experiment with different styles and editing techniques to keep things interesting." },
      { type: "media", kind: "youtube", url: "https://youtu.be/WkefqOecFX8?si=qlaucB7WNrYEZz2l", text: "The best of the 3. When he went 2-0. Strictly Business." },
      { type: "story", title: "The difference", text: "The first video, Just the Beginning, really feels like a high the whole way through. It was his first fight, and both of us were pretty new to the whole experience. I think that comes through in the editing as well. It's a much longer, more in-depth video that builds towards a massive, celebratory climax at the end.\n\nComparatively, his second video, Standing Tall, has a much more serious, business-like feel to it. It's definitely my favourite of the three. I experimented more with the editing, using flashbacks to his first fight and weaving together my own footage with vision from the official broadcast. I also used broadcast footage in the first video, but I think I managed to bring everything together much better the second time around." },
      { type: "media", kind: "youtube", url: "https://youtu.be/YDN42PlD4ls?si=mdGcPPaiKw2fwQIn", text: "His first fight. A wild wild way to start." },
      { type: "story", title: "Going forward", text: "For his third fight, I took a different approach again. I didn't film this one myself, but I edited a shorter mini vlog using footage of Brady talking, with clips from the fight playing over the top. It's a much simpler video compared to the first two.\n\nOne of the things I enjoy most about this series is getting to work with someone who's still at the very beginning of his career. There's always the possibility that he could go on to do something pretty big, and if he does, he'll have all these videos to look back on and see where it started.\n\nGoing forward, I want to keep experimenting with different styles of video production. Rather than repeating the same formula for every fight, I'd love to try different editing techniques, storytelling approaches and even completely different genres of videos. For me, that's what makes the whole project fun." },
      { type: "media", kind: "youtube", url: "https://youtu.be/dHCwylPieGU?si=u7MhI3D11Y429k_7", text: "Most recent, vlog 3." },
      { type: "gallery", items: [
        { src: "assets/brady-series-gallery-8-1.jpg", context: "Pregame to debut win" },
        { src: "assets/brady-series-gallery-8-2.jpg", context: "Pregame to debut win" },
        { src: "assets/brady-series-gallery-8-3.jpg", context: "Pregame to debut win" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "july-7",
    title: "July 7",
    category: "video",
    year: "2021",
    role: "direction · edit",
    client: "short film",
    context: "A COVID-era short film cut entirely from recycled footage.",
    cover: "assets/july-7-hero.gif",
    tileMedia: "assets/july-7-hero.gif",
    tileTitle: "July 7 Media Film",
    caseStyle: "feature",
    body: [
      "A short film made for media class during COVID. I couldn't leave the house to shoot, so I recycled old footage and presented it in a completely new way. One of the pieces I'm most proud of; because the style of the film WAS the constraint I was put under.",
    ],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://youtu.be/0ComU_gVSwU?si=qfYvC8qFSMfJAgKQ", text: "Gotta make do with what you got" },
      {
        type: "story",
        title: "How it came about",
        text: "I had a certain set of criteria to follow for my end-of-year Media Short Film. The original vision for the film was to be a trippy hallucination. But when the state was plunged into lockdown, I wasn't able to leave the house to get my footage. The music video scene was filmed illegally in order to get a pass, in the hope that restrictions would eventually lift and I could finish my film. That wasn't to be the case.\n\nSo I improvised. Threw out the script and created the video above. I weaved in the music video, along with other short films from back in the day, to create a cohesive, contextually accurate story.\n\nOn an unrelated note, I actually failed this assignment because I used recycled footage. Stiff. Still reckon it's pretty cool."
      },
      {
        type: "gallery",
        items: [
          { src: "assets/july-7-gallery-4-1.png", context: "Original vision" },
          { src: "assets/july-7-gallery-4-2.png", context: "Deleted scene from film for obvious reasons, red paint" },
          { src: "assets/july-7-gallery-4-3.png", context: "Original script" },
          { src: "assets/july-7-gallery-4-4.png", context: "Storyboard from my media portfolio" },
          { src: "assets/july-7-gallery-4-5.png", context: "Original script" },
          { src: "assets/july-7-gallery-4-6.png", context: "Original script" },
          { src: "assets/july-7-gallery-4-7.png", context: "Original script" },
        ],
      },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=WUAlJtwQcD4", text: "A test screening I had to submit halfway through the editing process." },
    ],
    credits: [],
  },
  {
    slug: "juxtaposition",
    title: "Juxtaposition",
    tileTitle: "Juxtaposition Short Film",
    category: "video",
    year: "2022",
    role: "",
    client: "Collarts",
    context: "A one-minute short film I had to create for a university assignment.",
    cover: "assets/juxtaposition-hero.gif",
    tileMedia: "assets/juxtaposition-hero.gif",
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=TF30t47LJa0", text: "Shot on location at our family farm in Shepparton, Victoria." },
    ],
    body: ["The vision was simple for this task: I wanted to make a slow-motion short film that alternated from intense to mellow scenes."],
    credits: [],
  },
  {
    slug: "the-bullying",
    title: "bullying.com",
    category: "video",
    year: "2019",
    role: "direction · camera · edit",
    client: "with Tyler",
    context: "A school assignment that ended up being a hilarious mockumentary.",
    cover: "assets/loops/the-bullying-hero.mp4",
    tileMedia: "assets/loops/the-bullying-hero.mp4",
    tileTitle: "bullying.com Documentary",
    caseStyle: "feature",
    body: [
      "When Tyler and I decided to partner up and create an anti-bullying PSA, we didn't know we'd get carried away and create a documentary that is as ridiculous as it is funny.",
    ],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://youtu.be/6iv9opA6FpQ?si=Pyss_VOeRxQnvGar", text: "A grounded thriller that has interwoven stories and firsthand accounts." },
      { type: "story", title: "The premise", text: "The film follows Tyler, a news reporter who visits a school to investigate its bullying culture, hearing firsthand from witnesses and victims. But as he digs deeper, he quickly discovers that the issues run far deeper than he first expected." },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=H8Tx5Eu957k", text: "All the interviews" },
    ],
    credits: [],
  },
  {
    slug: "visualisers",
    title: "Visualisers & Reels",
    category: "design",
    year: "ongoing",
    role: "edit · motion",
    client: "xaxtl",
    context: "Every release gets a Reel and a visualiser cut in Final Cut Pro — the moving half of the artwork.",
    cover: "assets/faces-banner.jpg",
    tileMedia: "assets/visualisers-reels.gif",
    tileHoverTitle: "VISUALISERS & REELS",
    caseStyle: "feature",
    body: [
      "Every xaxtl release gets a Reel and a short visualiser cut in Final Cut Pro — the moving half of the artwork. TikTok is next.",
    ],
    credits: [["edit", "Cristian Tassone"]],
    links: [{ label: "@xaxtl", url: "https://www.instagram.com/xaxtl/" }],
  },

  /* ================= DESIGN ================= */
  {
    slug: "cover-art",
    title: "Cover Art",
    category: "design",
    year: "2022 — now",
    role: "art direction · design",
    client: "xaxtl · Nastrokid",
    context: "Covers built to juxtapose the music. The songs are calm, so the art gets to be jarring.",
    cover: "assets/cover-art-hero.gif",
    tileMedia: "assets/cover-art-hero.gif",
    body: [
      "I use a range of tools to create my artworks, primarily Photoshop, Lightroom, Snapseed, and sometimes a bit of AI when I want to have some fun. Creative direction is useful, but a lot of the time, I’m just feeling the vibe of the music and letting my design style take control until I land on something cool.",
    ],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "image", url: "assets/cover-art-image-2.jpg", text: "Song is beautiful, artwork is a joke" },
      { type: "story", title: "The process", text: "When creating cover art, I rarely have a clear visual direction in mind, with most of my inspiration coming from the sound of the music itself. I usually start with a source image and experiment in Photoshop, going through countless iterations of different effects, colours and compositions until something feels right. When creating artwork for my own music, I have the freedom to experiment and take things in whatever direction I like. When working with other artists, I'll send through different versions and make revisions based on their feedback until we land on something we're both happy with." },
      { type: "gallery", items: [
        "assets/cover-art-gallery-4-1.JPG",
        "assets/cover-art-gallery-4-2.jpeg",
        "assets/cover-art-gallery-4-3.jpeg",
      ] },
      { type: "story", title: "Source material", text: "The two artworks below are good examples of how I use and manipulate source material in Photoshop. The first, Find You by Nastrokid, is one of my favourite pieces of artwork I've created using real photography, taking a still frame from a promotional video of Nastrokid lying on the grass and combining it with oversized typography, distressed textures and halftone patterns to create an optical illusion that ties into the meaning of the song. The second, Lose You by xaxtl, combines around six different source elements, including illustrations sourced from Google Images, heavily processed typography and various textural overlays. What I particularly like about this artwork is its composition, with the high-contrast monochromatic silhouettes framing the flowing typography, while the grain and distressed textures bring all the individual elements together." },
      { type: "media", kind: "image", url: "assets/cover-art-image-6.png", text: "Find You by Nastrokid, artwork" },
      { type: "media", kind: "image", url: "assets/cover-art-image-7.png", text: "Lose You (feat. Nastrokid & Kingkito) by xaxtl, artwork" },
      { type: "gallery", items: [
        { src: "assets/cover-art-gallery-8-1.png", context: "Nastrokid cover for ‘On My Own’" },
        { src: "assets/cover-art-gallery-8-2.png", context: "xaxtl cover for ‘Bomb Brunswick’" },
        { src: "assets/cover-art-gallery-8-3.jpg", context: "Nastrokid alt cover for ‘Khaled Rohaim’ EP" },
        { src: "assets/cover-art-gallery-8-4.png", context: "Nastrokid alt cover for ‘Doubts’" },
        { src: "assets/cover-art-gallery-8-5.jpg", context: "xaxtl cover for ‘NEW GIRL (feat. Nastrokid)’" },
        { src: "assets/cover-art-gallery-8-6.png", context: "Nastrokid cover for ‘Khaled Rohaim’ EP" },
        { src: "assets/cover-art-gallery-8-7.jpg", context: "Cool cover using multiple real paintings" },
      ] },
      { type: "media", kind: "image", url: "assets/cover-art-image-9.png", text: "Sometimes I dabble in AI artwork too. Sue me. It’s funny." },
    ],
    credits: [],
  },
  {
    slug: "music-posters",
    title: "Music Posters",
    category: "design",
    year: "",
    role: "",
    client: "",
    context: "Project details coming soon.",
    cover: "assets/music-posters-hero.gif",
    tileMedia: "assets/music-posters-hero.gif",
    body: [],
    credits: [],
  },
  {
    slug: "map-posters",
    title: "Map Prints",
    tileTitle: "Map Prints",
    category: "design",
    year: "2026",
    role: "designer",
    client: "business",
    context: "A personal design project exploring the creation of stylised map posters with the intention of selling them as physical prints.",
    cover: "assets/map-posters-hero.gif",
    tileMedia: "assets/map-posters-hero.gif",
    body: ["Earlier in 2026, I experimented with creating custom map posters as a potential small business venture, combining my interests in graphic design and business. Although the project never really took off because I didn’t give it my full effort, I developed a design concept that could be adapted to different towns, suburbs and cities."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "image", url: "assets/map-posters-image-2.jpg", text: "Sorrento Sunset design" },
      { type: "story", title: "Design & Creative Process", text: "I used a website called Snazzy Maps, which allows you to customise the appearance of Google Maps and export map imagery, giving me the source material to work with in Photoshop. From there, I experimented with different colour palettes, gradients, textures, lighting effects and typography to turn an otherwise ordinary street map into something more decorative. The Sorrento poster shown here was the final design I landed on, featuring warm pastel colours, glowing road networks, grain textures and typography that extends beyond the border. Although I could have easily experimented with generative AI for a project like this, everything was created manually in Photoshop. Unfortunately, I no longer have the original Photoshop file, but looking back at some of the design choices, I think it’s fairly apparent that this was my own experimentation." },
      { type: "gallery", items: [
        { src: "assets/map-posters-gallery-4-1.png", context: "Design process" },
        { src: "assets/map-posters-gallery-4-2.png", context: "Design process" },
        { src: "assets/map-posters-gallery-4-3.png", context: "Design process" },
      ] },
      { type: "story", title: "Business idea", text: "The initial intention was to have these posters professionally printed and sell them as decorative pieces, with the potential to offer different locations and personalised designs. What interested me about the project was the opportunity to combine my graphic design skills with my interest in business and turn something relatively simple into a physical product. Ultimately, it was one of those ideas that I never gave my full commitment to, and I think it could have gone further had I put more time and effort into it. While it never developed into an actual business, it was still an enjoyable exercise in designing something with a commercial purpose in mind." },
    ],
    credits: [],
  },
  {
    slug: "local-footy-hub-graphics",
    title: "Local Footy Hub Design",
    tileTitle: "Local Footy Hub Design",
    category: "design",
    year: "2026",
    role: "editor",
    client: "GameFace",
    context: "I create eye-catching graphics used to promote Local Footy Hub content.",
    cover: "assets/local-footy-hub-design-hero.gif",
    tileMedia: "assets/local-footy-hub-design-hero.gif",
    body: ["These designs are mostly used on the Local Footy Hub website as article covers, but also feature in social media posts and other general marketing content."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: [
        { src: "assets/local-footy-hub-gallery-1-1.png", context: "A design from the 2026 season" },
        { src: "assets/local-footy-hub-gallery-1-2.png", context: "A design from the 2026 season" },
        { src: "assets/local-footy-hub-gallery-1-3.png", context: "A design from the 2026 season" },
        { src: "assets/local-footy-hub-gallery-1-4.png", context: "A design from the 2026 season" },
        { src: "assets/local-footy-hub-gallery-1-5.png", context: "A design from the 2026 season" },
        { src: "assets/local-footy-hub-gallery-1-6.png", context: "A design from the 2026 season" },
      ] },
      { type: "story", title: "About the work", text: "When it comes to designing article covers for GameFace, I've always wanted them to have a consistent, professional look. My style is pretty simple, with bold typography, dark backgrounds and clean layouts. I try to keep everything uniform so that the designs are easily recognisable, while still giving myself room to experiment with different images, effects and styles depending on the article.\n\nTo make this process easier, I built my own design software, GF Studio, which allows me to work from a consistent template rather than starting from scratch each time. It's especially handy when I'm creating covers for multiple leagues at once. I go into much greater detail about how the software works and my design process on the GF Studio project page." },
      { type: "links", items: [{ label: "GF Studio", url: "#/software/gf-studio", sameTab: true }] },
    ],
    credits: [],
  },
  {
    slug: "test-project",
    title: "Test Project",
    category: "design",
    hidden: true,
    year: "2026",
    role: "creative direction · design · production",
    client: "Experimental Studio",
    context: "A deliberately full project page used to test every part of the portfolio system in one place.",
    cover: "assets/visualisers-reels.gif",
    tileMedia: "assets/visualisers-reels.gif",
    tileHoverTitle: "FULL MODULE TEST",
    embed: "https://open.spotify.com/embed/album/3k8ZZE23Rnued4ed5gDU4K",
    embedHeading: "Sound for the room",
    embedNote: "A loose collection of textures, half-finished ideas and late-night decisions that set the project's pace.",
    youtube: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    youtubeHeading: "A moving sketchbook",
    youtubeNote: "This video is here to test the full-width player, its side panel and the alternating rhythm between modules.",
    gallery: [
      "assets/find-you.jpg", "assets/doomed.jpg", "assets/heart.jpg",
      "assets/street-scene.jpg", "assets/bench-collage.jpg", "assets/faces-banner.jpg",
    ],
    body: [
      "This is placeholder copy for a full-page test. It lets us judge the spacing, hierarchy and rhythm of a project without waiting for a real brief.",
      "Every module is intentionally populated: a moving hero, music, video, a gallery and external links. Once this feels right, the system is ready for the real projects.",
    ],
    storyModules: [
      {
        title: "The long way around",
        text: "A full-width Story Module for longer thoughts, process notes or a moment that needs room to breathe. It sits between the media and gallery modules without breaking the page rhythm.",
      },
    ],
    credits: [["test build", "Cristian Tassone"]],
    links: [
      { label: "project archive", url: "https://example.com" },
      { label: "view process", url: "https://example.com" },
    ],
  },

  /* ================= SPORT =================
     (placeholder copy — swap in real details & imagery) */
  {
    slug: "local-footy-hub",
    title: "Local Footy Hub Articles",
    tileTitle: "Local Footy Hub Articles",
    category: "sport",
    additionalChannels: ["gameface"],
    year: "2025 — now",
    role: "founder · builder",
    client: "independent",
    context: "Creating stats-based articles for Local Footy Hub, covering everything from team rankings and match previews to in-depth football analysis.",
    cover: "assets/local-footy-hub-articles-hero.gif",
    tileMedia: "assets/local-footy-hub-articles-hero.gif",
    body: ["I use stats to find interesting trends, compare teams and write articles that go beyond just the results. I turn facts into stories that are promoted on social media and published on the Local Footy Hub website."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "About the articles", text: "One of the main things I focus on with Local Footy Hub is creating articles based around statistics. Unlike professional football, detailed stats and analysis aren't nearly as common in local footy, so I like finding different ways to use the data that's available to create interesting stories. Each week, I take statistics from Premier Data and use programs I've built myself to break them down, find unusual trends and turn the numbers into articles. The articles are then promoted across social media, with the main goal of driving traffic back to the Local Footy Hub website." },
      { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-3-1.png", text: "Frankston deep dive..." },
      { type: "story", title: "Index Scores", text: "One of the regular types of articles I write is based around index scores, where I take a range of different statistics and combine them into one overall rating. This allows me to rank teams based on specific areas of their game, rather than just looking at wins, losses or ladder positions. I've created indexes for things like defensive performance, using different statistical categories to work out which teams are performing the best. From there, I write articles breaking down the rankings, highlighting standout teams and explaining what the numbers actually mean." },
      { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-5-1.png", text: "Security score for Perth Football League" },
      { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-5-2.png", text: "Security score for Perth Football League" },
      { type: "story", title: "Pound for Pound", text: "One of my bigger projects this year was the Pound for Pound series, where I took teams from across multiple local football leagues and ranked them against each other. The challenge was finding a way to compare teams fairly, considering they're all playing in different competitions. I built a system that standardises their performances within their own leagues, allowing me to create an overall ranking and work out which teams are the best pound for pound. The rankings were updated weekly, which gave me plenty to write about, from teams climbing the rankings to surprise performances and comparisons between leagues." },
      { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-7-1.png", text: "Pound for Pound article" },
      { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-7-3.png", text: "Pound for Pound website" },
      { type: "links", items: [
        { label: "Pound for Pound - Article", url: "https://localfootyhub.com.au/stream/watch/583070e03c354480a5de9208a1472a2d" },
        { label: "Pound for Pound - Website", url: "https://localfootyhub.netlify.app/" },
      ] },
      { type: "story", title: "How2Win, Fixture Rankings & Finals Previews", text: "Another big part of my content is looking ahead at upcoming games and trying to predict what might happen. I've written fixture previews, fixture difficulty rankings and finals contender articles, using statistics from throughout the season to assess how teams match up against each other. I also built my own software called How2Win, which analyses match statistics to identify what teams need to do to win. I then use these findings to write articles that go beyond just tipping a winner, instead explaining the numbers, trends and matchups behind the predictions." },
      { type: "links", items: [
        { label: "How to Win - Article", url: "https://localfootyhub.com.au/stream/watch/e33650cf90cf4e90821dcd5beea74f3f" },
        { label: "Fixture Ranking - Article", url: "https://localfootyhub.com.au/stream/watch/785a4044decb4d839ec8044c33687b5c" },
        { label: "Deep Dive - Article", url: "https://localfootyhub.com.au/stream/watch/1c3e155c2ba44ca58781b4b9310d1d74" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "mpfnl-footy-show",
    title: "MPFNL Footy Show",
    tileTitle: "MPFNL Footy Show",
    category: "sport",
    year: "2025",
    role: "production team · camera",
    client: "GameFace and MPFNL",
    context: "Assisting with the weekly production of the MPFNL Footy Show, from studio setup and content preparation through to filming and coordinating the show.",
    cover: "assets/mpfnl-footy-show-hero.gif",
    tileMedia: "assets/mpfnl-footy-show-hero.gif",
    body: ["Each week, I worked alongside the production team to help bring the MPFNL Footy Show together. My role covered a bit of everything, from preparing the studio, hosts and statistics to operating cameras and helping run the show itself."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "image", url: "assets/mpfnl-footy-show-image-2.png", text: "The setup" },
      { type: "story", title: "My role", text: "For the MPFNL Footy Show, I was involved in the weekly production of the show, helping out with pretty much everything from the preparation through to filming and getting the footage ready for editing.\n\nBefore each show, I'd help set up the studio, including the cameras, microphones, audio equipment and lighting. I'd also help prepare the hosts and guests, making sure everything was ready to go before we started filming.\n\nAnother big part of my role was preparing the content for the show. This included putting together statistics for the hosts to discuss, as well as creating PowerPoint presentations that they'd use throughout the episode. It was a good mix of my interest in football statistics and the production side of things.\n\nDuring filming, I'd help operate the cameras, control the PowerPoint slides and coordinate the timing of the show. This meant following along with the discussion, knowing when to move to the next slide and making sure everything ran as smoothly as possible.\n\nOnce filming was finished, I'd upload the footage so it could be accessed and edited off-site, before eventually being published.\n\nWhat I enjoyed most about the role was getting to be involved in so many different parts of the production. Rather than just operating a camera, I got to help with the preparation, content and technical side of putting a weekly sports show together." },
      { type: "gallery", items: [
        { src: "assets/mpfnl-footy-show-gallery-4-1.png", context: "SFNL Media day" },
        { src: "assets/mpfnl-footy-show-gallery-4-2.png", context: "In studio" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "sport-filming",
    title: "Sport Filming",
    tileTitle: "Sport Filming",
    category: "sport",
    year: "2024 - now",
    role: "camera operator",
    client: "GameFace",
    context: "Filming and livestreaming local sporting events for GameFace Media since 2024, including major football matches and grand finals across Victoria.",
    cover: "assets/sport-filming-hero.gif",
    tileMedia: "assets/sport-filming-hero.gif",
    body: ["Since joining GameFace in 2024, I've developed into one of their leading camera operators, trusted to cover some of the biggest matches on the local football calendar. Alongside filming, I also manage the technical side of livestreams, including setting up, live scoring and providing statistics for commentators."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: [
        { src: "assets/sport-filming-gallery-2-1.png", context: "In the commentary box for the MPFNL Grand Final" },
        { src: "assets/sport-filming-gallery-2-2.png", context: "Interview" },
        { src: "assets/sport-filming-gallery-2-3.png", context: "Pregame setup" },
        { src: "assets/sport-filming-gallery-2-4.png", context: "Pregame broadcast" },
        { src: "assets/sport-filming-gallery-2-5.png", context: "Filming the MPFNL Grand Final" },
        { src: "assets/sport-filming-gallery-2-6.png", context: "Sunset" },
      ] },
      { type: "story", title: "The filming process", text: "Most of my filming involves Australian rules football, where I've developed a strong understanding of how to follow the play, anticipate where the ball is going and keep camera movements smooth. Knowing the game well makes a massive difference, particularly when trying to capture important moments as they happen.\n\nOn game day, I'm usually working independently, setting up my Canon HF G70 camera and Benro tripod before filming the match. I'm also trusted to set up remote cameras that are controlled from the studio, along with handling and looking after expensive camera equipment throughout the season.\n\nOutside of football, I've also filmed soccer and occasionally netball for GameFace. Each sport presents different challenges when it comes to following the action, and I've enjoyed adapting my filming techniques to suit them.\n\nFilming has become one of my strongest skills, and it's something I've continued to improve with every game I've covered." },
      { type: "media", kind: "youtube", url: "https://youtu.be/Xl42MFjbX2s", text: "Good display of filming for this match winning goal" },
    ],
    credits: [],
  },
  {
    slug: "match-analysis",
    title: "Data Analysis",
    tileTitle: "Match Analysis",
    category: "data",
    year: "2025 — now",
    role: "analysis",
    client: "placeholder",
    context: "Analysing local footy statistics to break down team and player performances, identify trends and provide insights for coaches and my own articles.",
    cover: null,
    body: ["Detailed stat analysis is pretty common in the AFL, but in local footy, it's almost non-existent. I wanted to bring some of that same level of analysis to the local game, working with coaches and using the findings to create articles and content for the MPFNL Footy Show."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "Finding the patterns", text: "One of the things I've always found interesting about local football is how little statistical analysis there actually is. At AFL level, teams have access to all sorts of detailed data and insights, but at the local level, most of that simply doesn't exist. So I've made it a bit of a focus of mine to see how much information I can get out of the statistics that are available.\n\nEach week, I take data from Premier Data and use a combination of Excel, spreadsheets and my own custom-built software to break it all down. I compare statistics across multiple rounds, create my own indexes, and look for trends that might not be obvious just by looking at the ladder or final scores." },
      { type: "media", kind: "image", url: "assets/match-analysis-image-3.png", text: "An excerpt of analysis done for the MPFNL Footy Show this year." },
      { type: "story", title: "Team & player breakdowns", text: "A big part of this is doing detailed team and player breakdowns. I'll look at things like strengths and weaknesses, how teams perform when they win compared to when they lose, individual player performances, game style and efficiency, and how different teams match up against each other. I've also done some pretty extensive deep dives into individual teams, looking through their statistics to get a better understanding of how they play and where they might be able to improve.\n\nI've also worked closely with current and former local football coaches, providing statistical breakdowns and insights that they can use when assessing their own teams, individual players or preparing for upcoming opponents. I won't go into the specifics of who I've worked with, but it's been really interesting being able to share my findings with people who have firsthand experience coaching the game." },
      { type: "media", kind: "image", url: "assets/match-analysis-image-5.png", text: "How to Win data pack that I made for the WGFNL Grand Final commentary team" },
      { type: "story", title: "Turning data into stories", text: "Outside of that, I use a lot of the same analysis for my Local Footy Hub articles and the MPFNL Footy Show. This includes preparing statistics and talking points for presenters, writing match previews, creating team rankings and producing graphs and visualisations to help explain the findings.\n\nFor me, the most enjoyable part is finding something in the numbers that tells a story. Whether it's an unusual trend, a statistical weakness or a comparison between two teams, I like being able to take a huge amount of data and turn it into something that actually makes sense. It's the sort of analysis you see all the time in the AFL, and something I'd love to see become more common in local footy." },
      { type: "story", title: "Example documents", text: "Below are two documents I prepared for a Footy Show deep dive, where we were taking a closer look at each team's season. This particular week focused on Karingal. The player deep dive is nine pages long and goes into a lot of detail. I've blurred out some of the statistics out of respect for the club and to keep certain information private." },
      { type: "links", items: [
        { label: "Karingal - Player Deep Dive", url: "https://drive.google.com/file/d/1beNkmVtmPHVyVSFmYxJjTc_FxmOYpzr7/view?usp=drive_link" },
        { label: "Karingal - Team Deep Dive", url: "https://drive.google.com/file/d/1v4aDUpSNHr0EAQu6aHfyDsfjOqL_LKu5/view?usp=drive_link" },
      ] },
      { type: "gallery", items: [
        { src: "assets/match-analysis-gallery-9-1.png", context: "Deep dive for the WGFNL Grand Final" },
        { src: "assets/match-analysis-gallery-9-2.png", context: "Deep dive from 2025" },
        { src: "assets/match-analysis-gallery-9-3.png", context: "Deep dive from 2025" },
        { src: "assets/match-analysis-gallery-9-4.png", context: "Deep dive from 2025" },
        { src: "assets/match-analysis-gallery-9-5.png", context: "Deep dive for the WGFNL Grand Final" },
        { src: "assets/match-analysis-gallery-9-6.png", context: "Data analysis from 2025" },
      ] },
    ],
    credits: [],
  },

  /* ================= SOFTWARE ================= */
  {
    slug: "scorebug",
    title: "Scorebug",
    category: "software",
    year: "2026",
    role: "design · vibe coded",
    client: "GameFace",
    context: "An on-screen scorebug I built for local football broadcasts, featuring a range of detailed statistics and graphics.",
    cover: "assets/scorebug-hero.gif",
    body: [
      "Local football broadcasts often have pretty basic on-screen graphics, so I decided to build my own. What started as a small design exercise turned into a fully functioning scorebug that we now sometimes use on game days, with the potential to take it even further.",
    ],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://youtu.be/y1ERU8vf7JM", text: "Here is a quick demo of all the features the scorebug can show" },
      { type: "gallery", items: ["assets/scorebug-gallery-5.png", "assets/scorebug-gallery-4.png", "assets/scorebug-gallery-6.jpg"] },
      { type: "story", title: "About the project", text: "When it comes to local football broadcasting, the on-screen graphics are admittedly pretty basic. So I took it upon myself to build my own.\n\nWhat sets mine apart is the amount of detail and stats it provides. Apart from the basics of scoring and time, I created a system where every score input generates a stat pack that can be accessed and displayed throughout the game.\n\nIt was important that the controls for the software were simple, as it was an initial goal of mine to sell it to leagues and teams. The bug itself and controls are all run via an HTML file that is accessible via a link. As seen in the images below, there are desktop and phone versions that both offer the same functions.\n\nWhat started as a small design exercise for myself turned into a product that we now sometimes use on game days, and hopefully can use more in the future. It's also something I'm very interested in eventually selling to leagues, teams, and local broadcasters." },
      { type: "gallery", items: ["assets/scorebug-gallery-3.png", "assets/scorebug-gallery-1.png", "assets/scorebug-gallery-2.png"] },
    ],
    credits: [["design & build", "Cristian Tassone"]],
  },
  {
    slug: "stat-deck",
    title: "Stat Deck",
    category: "software",
    year: "2026",
    role: "vibe coded",
    client: "GameFace",
    context: "A live stats dashboard I built for local football commentators, connected directly to my on-screen scoreboard.",
    cover: "assets/stat-deck-hero.gif",
    body: ["Commentators in local sport don't have access to many stats, and most of the information they use is stuff they've had to dig up themselves. So I built the Commentary Desk, a live stats dashboard that connects and runs directly from the scorebug I created, automatically updating throughout the game with no extra work required."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: ["assets/stat-deck-gallery-2-1.png", "assets/stat-deck-gallery-2-2.png"] },
      { type: "story", title: "How it works", text: "This single page website is a companion site to the main scorebug I created. As each score is plotted, the Stat Deck site updates with stats and auto-generates notes. The idea is that the commentator can have this in front of them during the game and, at a glance, have access to stats and game notes without having to do any extra work themselves." },
    ],
    credits: [["design & build", "Cristian Tassone"]],
  },
  {
    slug: "dreamteam",
    title: "Dreamteam",
    tileTitle: "Dreamteam",
    category: "software",
    year: "2026",
    role: "creator",
    client: "business opportunity",
    context: "An interactive fantasy football platform that allows users to build their own local football team using real player statistics and a salary cap.",
    cover: "assets/dreamteam-hero.gif",
    body: ["Inspired by the popularity of AFL SuperCoach and fantasy football, I wanted to bring a similar experience to the local football community."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "The concept", text: "Fantasy football is such a big part of how people engage with the AFL, and I wanted to explore whether that same level of engagement could be replicated at a local level. With the amount of player data available through Premier Data, I saw an opportunity to create a platform where people could select their own team of local footballers, follow their performances and compete against others. It also gives people a reason to take an interest in players and clubs outside of their own." },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=1U6A6YrNanA", text: "Watch the short beta demo here, or have a play around yourself below..." },
      { type: "links", items: [
        { label: "Beta Site", url: "https://local-footy-dream-team.vercel.app/" },
      ] },
      { type: "story", title: "Development", text: "A large part of this project was developing the mechanics behind the game itself, including establishing a salary cap, creating a player pricing system based on Ranking Points, determining positional requirements and introducing features such as captain selection, trades and projected scores. I then brought these mechanics together through an interactive website featuring a visual team builder, player filtering and statistical comparisons. I wanted the experience to feel intuitive and familiar to anyone who had previously played fantasy football, while ensuring there was a genuine strategic element to building a team and presenting a large amount of statistical information in a clean and accessible way." },
      { type: "media", kind: "image", url: "assets/dreamteam-image-6.png", text: "Designed to function like fantasy football, visually and mechanically." },
      { type: "story", title: "Business opportunity", text: "Beyond the software itself, I saw this as a potential business opportunity for Local Footy Hub, or any sport league. One of the biggest advantages of fantasy football is that it encourages people to return every week, creating ongoing engagement rather than relying solely on individual articles or social media posts. The project also opens up potential opportunities for sponsorship, competitions and further statistical content. It's a project that brings together several of my interests and skills, including football, data analysis, software development, design and business strategy." },
      { type: "media", kind: "image", url: "assets/dreamteam-image-8.png", text: "Build your customised local sport Dreamteam system, with some example rules below..." },
      { type: "gallery", items: [
        { src: "assets/dreamteam-gallery-9-1.png", context: "Rules" },
        { src: "assets/dreamteam-gallery-9-2.png", context: "Rules" },
        { src: "assets/dreamteam-gallery-9-3.png", context: "Rules" },
        { src: "assets/dreamteam-gallery-9-4.png", context: "Rules" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "pound-for-pound-website",
    title: "Pound for Pound Website",
    tileTitle: "Pound for Pound Website",
    category: "data",
    year: "2026",
    role: "creator",
    client: "GameFace",
    context: "An interactive local football stats website I built, allowing users to explore team rankings, track performances and compare teams from different leagues.",
    cover: "assets/pound-for-pound-website-hero.gif",
    tileMedia: "assets/pound-for-pound-website-hero.gif",
    body: ["After creating the Pound for Pound rankings for Local Footy Hub, I wanted to take the idea a step further and make the data more accessible. Rather than just reading the weekly articles, people could now explore the statistics themselves and make their own comparisons."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: [
        { src: "assets/pound-for-pound-website-gallery-2-1.png", context: "Screenshot from the website" },
        { src: "assets/pound-for-pound-website-gallery-2-2.png", context: "Screenshot from the website" },
        { src: "assets/pound-for-pound-website-gallery-2-3.png", context: "Screenshot from the website" },
      ] },
      { type: "story", title: "About the project", text: "The idea behind the Pound for Pound website was to create an all-in-one place where people could explore local football statistics in more detail. Rather than just publishing weekly rankings in articles, I wanted to give people the ability to interact with the data themselves, compare teams and see how they stack up against each other.\n\nThe website brings together teams from multiple local football leagues and uses a standardised ranking system to compare their performances fairly, regardless of which competition they play in. Users can explore the rankings, track how teams have moved throughout the season and compare different teams and leagues against each other.\n\nFor me, it was about taking the statistics I was already using for my Local Footy Hub articles and turning them into something people could actually play around with. Instead of just reading about which team is ranked the best, they can jump onto the website, explore the numbers and make their own comparisons." },
      { type: "links", items: [{ label: "Visit the site, here!", url: "https://localfootyhub.netlify.app/" }] },
    ],
    credits: [],
  },
  {
    slug: "how2win-analyser",
    title: "How2Win Analyser",
    category: "data",
    year: "2026",
    role: "vibe coded",
    client: "Personal",
    context: "A 10-step football data analyser I built to break down matchups, identify key statistics and predict which team is most likely to win.",
    cover: "assets/how2win-analyser-hero.gif",
    tileMedia: "assets/how2win-analyser-hero.gif",
    body: ["How2Win is a software tool I built to analyse local football matches using real match statistics. Through a 10-step process, I can import data, compare teams and identify the key areas that could decide a game. The software then produces a detailed report that helps predict the winner and explain why."],
    storyModules: [{
      title: "How it came about",
      text: "I've always been interested in using statistics to understand football beyond just the final score. So I decided to build How2Win, a software tool that takes real match data and uses it to work out what each team needs to do to win.\n\nThe software works through a 10-step process, starting with importing the ladder, match results and detailed team statistics from Premier Data. One of the biggest parts of building it was creating a data parser that could take all this information, sort it, clean it up and make sure everything matched correctly.\n\nOnce the data is imported, I can select the matchups I want to analyse. The software then looks through a huge range of statistics, comparing how teams perform when they win versus when they lose, their recent form, head-to-head results and which statistical trends have the biggest impact on their results.\n\nOne of my favourite features is how it can identify specific statistical targets. Rather than just saying one team is better than another, it can find things like how often a team wins when they reach a certain number of clearances, or how two different statistics work together to influence a result.\n\nThe final step generates a detailed report outlining the findings, key statistics and what each team needs to do to win. I can then use this information to help write articles and make predictions about upcoming games.\n\nFor me, the whole idea was to take the large amount of data available in local football and turn it into something that actually tells a story. Rather than just looking at numbers on a spreadsheet, How2Win helps explain why teams win, why they lose and what might happen when they face each other.",
    }],
    credits: [],
  },
  {
    slug: "portfolio",
    title: "Portfolio Workbench",
    tileTitle: "Portfolio Workbench",
    category: "software",
    hidden: true,
    draftOnly: true,
    year: "2026",
    role: "creator",
    client: "Personal",
    context: "The tools I built to create, organise, and publish my portfolio.",
    cover: "assets/portfolio-workbench-creator.png",
    tileMedia: "assets/portfolio-workbench-creator.png",
    pageModules: [
      { type: "overview", copy: "I wanted a way to add projects to this site without rebuilding the layout every time. So I made a workspace for putting pages together, organising their media, and checking an update before it goes live." },
      { type: "story", title: "Building a project", text: "I open a project in the editor and arrange the modules it needs: an overview, a story, a video, a gallery, or links. The preview shows how those pieces sit together as I work. Brady Series is a good example because it mixes written context, video and photos on the same page." },
      { type: "media", kind: "image", url: "assets/portfolio-workbench-creator.png", text: "Editing Brady Series in Project Creator, with the live preview on the right." },
      { type: "story", title: "Organising the media", text: "The Asset Uploader lets me group heroes and galleries by project and stage several projects before uploading. It gives the files consistent names and generates a handoff, so I can see what belongs where without sorting it all by hand." },
      { type: "media", kind: "image", url: "assets/portfolio-workbench-uploader.png", text: "Staging hero and gallery media before adding it to the portfolio." },
      { type: "media", kind: "image", url: "assets/portfolio-workbench-finished.png", text: "The finished Brady Series page, built from the modules shown above." },
      { type: "story", title: "From Tinker to live", text: "Tinker is where I check how changes look and behave before anyone else sees them. Once I’m happy, I can use Tinker Deploy to review the changed files and confirm what goes live. I can do that without needing an AI session just to publish the site." },
      { type: "media", kind: "image", url: "assets/portfolio-workbench-deploy.png", text: "Tinker Deploy mockup showing the checks that run before publishing." },
    ],
    credits: [],
  },
  {
    slug: "footyarch",
    title: "FootyArch",
    tileTitle: "FootyArch",
    category: "software",
    year: "2026",
    role: "vibe coded",
    client: "Personal",
    context: "A personal application that I use to track the AFL games I attend.",
    cover: "assets/footyarch-hero.gif",
    body: ["I'm a person that loves going to the football. Since learning how to vibe code with services like Claude and Codex, I've had the creative freedom to go wild. Since 2006 I've been attending games, and with the help of Dad's diary and my memory, I have inputted every single game I have attended."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: ["assets/footyarch-gallery-2-1.png", "assets/footyarch-gallery-2-2.png", "assets/footyarch-gallery-2-3.jpg", "assets/footyarch-gallery-2-4.png"] },
      { type: "story", title: "How it works", text: "The app is super simple to use. When it comes time to update the tracker, I go to FootyTables (an AFL stats website) and simply copy and paste the match results into my app. The app then sorts the results and gives me a simple summary of all the games. From here, I can select which games I've attended.\n\nThe real magic starts, though, with the analysis and diary pages. It's in these sections where I can get a better understanding of the types of games I've been to, as well as follow and dissect everything in more detail." },
    ],
    credits: [],
  },
  {
    slug: "gf-studio",
    title: "GF Studio",
    tileTitle: "GF Studio",
    category: "software",
    year: "2026",
    role: "vibe coded",
    client: "Personal",
    context: "A design studio software I created for myself to produce consistent designs in the same style for my work at GameFace.",
    cover: "assets/gf-studio-hero.gif",
    body: ["A design studio software I built using Claude Code to create consistent designs for my work at GameFace. It allows me to work from a uniform template, make quick changes and export multiple designs at once."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://youtu.be/eeUg8pqSK7I", text: "Watch a short demo here of how it works" },
      { type: "story", title: "How it came about", text: "For the longest time, when I was designing stuff for GameFace, my designs were all over the place, inconsistent and could have been better. So I decided to use Claude Code to build my own design studio software to make the whole process easier and more consistent.\n\nInstead of designing from scratch each time, I now have a template where all the text is in the same spot. I can alter the text, tinker with a few effects, drag and drop an image, and save everything in a batch.\n\nSometimes I'm designing for ten leagues at a time, so rather than doing each one individually, I can make all my changes, hit save, and export them all at once." },
      { type: "gallery", items: [
        { src: "assets/gf-studio-gallery-4-1.png", context: "Social media size ratio" },
        { src: "assets/gf-studio-gallery-4-2.png", context: "Desktop size ratio" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "c95-exchange",
    title: "C95 Exchange",
    tileTitle: "C95 Exchange",
    category: "software",
    year: "2026",
    role: "vibe coded",
    client: "Personal",
    context: "A personal banking and money tracker, made with a Windows 95 theme.",
    cover: "assets/c95-exchange-hero-slow.gif",
    body: ["C95 Exchange is a personal money tracker I built to keep track of my savings, interest and financial trends. What started as a simple way to view my money eventually turned into a creative project, complete with a Windows 95-inspired design."],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "How it came about", text: "There are heaps of money trackers out there, but none of them really did it for me. So I decided to build my own.\n\nAt the beginning, it was just a way for me to keep track of my money, but it slowly turned into a creative project when I decided to have a bit of fun with the design. After experimenting with a few different styles, I eventually settled on a Windows 95 theme for the software.\n\nAt the end of each month, I update my savings balance and import any interest I've earned. With just that information, which I've also backdated to 2018, I can see trends, forecasts, interest earned, how different years stack up against each other, and a whole bunch of other things too." },
      { type: "gallery", items: [
        { src: "assets/c95-exchange-gallery-3-1.png", context: "Main view of savings" },
        { src: "assets/c95-exchange-gallery-3-2.png", context: "Other tables and graphs" },
        { src: "assets/c95-exchange-gallery-3-3.png", context: "Admin page" },
      ] },
    ],
    credits: [],
  },
  {
    slug: "live-ladder",
    title: "Live Ladder",
    tileTitle: "Live Ladder",
    category: "data",
    year: "2026",
    role: "vibe coded",
    client: "GameFace",
    context: "On-screen live ladder which was used for the final game of the MPFNL season.",
    cover: "assets/live-ladder-hero.gif",
    tileMedia: "assets/live-ladder-hero.gif",
    body: [
      "It went down to the wire for Dromana in Division 1 for the MPFNL. They needed to make a certain percentage to make finals or even sneak into the top three. So I took the audience along for the journey.",
    ],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "", text: "Live Ladder highlights!" },
      { type: "gallery", items: [] },
    ],
    credits: [],
  },
  {
    slug: "smartphone",
    title: "Smartphone Photography",
    tileTitle: "Smartphone Photography",
    category: "university",
    year: "2022",
    role: "photographer",
    client: "Collarts",
    context: "A smartphone photography assignment exploring perspective, scale and atmosphere through a series of photographs of Melbourne landmarks.",
    cover: "assets/loops/smartphone-hero.mp4",
    tileMedia: "assets/loops/smartphone-hero.mp4",
    body: ["For this Collarts assignment, I created a six-image photography folio titled ‘There's Always a Bigger Fish’. Using only a smartphone, I photographed recognisable Melbourne landmarks from different perspectives, using the surrounding sky to emphasise their scale and create a darker, more atmospheric look."],
    pageModules: [
      { type: "overview" },
      { type: "gallery", items: [
        "assets/smartphone-gallery-2-1.jpg",
        "assets/smartphone-gallery-2-2.jpg",
        "assets/smartphone-gallery-2-3.jpg",
        "assets/smartphone-gallery-2-4.jpg",
        "assets/smartphone-gallery-2-5.jpg",
        "assets/smartphone-gallery-2-6.jpg",
      ] },
      { type: "story", title: "About my submission", text: "As part of my studies at Collarts, I completed a smartphone photography assignment where the challenge was to create a series of visually interesting photographs using just a phone. Rather than simply taking six unrelated photos, I wanted to build a collection around a particular idea, with each image contributing to the same overall theme.\n\nI came up with the concept There’s Always a Bigger Fish, which was about putting things we consider large into perspective. I decided to photograph recognisable Melbourne landmarks, framing them against the enormous sky above. The idea was to make these buildings and structures appear relatively small compared to the clouds surrounding them, giving the images a sense of scale and making people look at familiar locations a little differently.\n\nBefore taking my final photos, I experimented with different weather conditions and times of day. I initially considered shooting around golden hour, but found that clear skies didn't provide the texture I was looking for. I eventually settled on overcast conditions, where the clouds added more detail and helped create the gloomy atmosphere I wanted.\n\nFor the final collection, I selected six photographs and edited them in Photoshop using Camera Raw. I adjusted the exposure, highlights, shadows, colour temperature and grain, eventually settling on a purple colour palette that gave the images a darker, slightly gritty appearance. I also used a narrow portrait crop to give the sky more space within each frame and keep the attention on the relationship between the landmarks and their surroundings.\n\nOne of my main goals was to make all six photographs feel like they belonged together, rather than looking like individual images taken at different locations. Through consistent framing, colour grading and image selection, I was able to create a collection with a recognisable visual style.\n\nLooking back, I was particularly happy with the location scouting and how closely the finished photographs followed my original concept. The assignment also taught me a lot about how important planning, lighting, composition and post-production are to photography. It showed me that you don't necessarily need expensive camera equipment to create interesting images, provided there's a clear idea behind what you're trying to capture." },
      { type: "links", items: [{ label: "Read my Submission", url: "https://drive.google.com/file/d/1FusX8pMvlQofpS49L5_0A2CRTax04BQf/view?usp=drive_link" }] },
    ],
    credits: [],
  },
  {
    slug: "genre-composition",
    title: "Genre Composition",
    tileTitle: "Genre Composition",
    category: "music",
    year: "2022",
    role: "producer",
    client: "Collarts",
    context: "An original electronic music composition exploring atmospheric sound design, layered textures and experimental production techniques.",
    cover: "assets/genre-composition-hero.gif",
    tileMedia: "assets/genre-composition-hero.gif",
    body: ["For this Collarts assignment, I produced an original electronic track combining chilled, downtempo elements with atmospheric sound design and experimental textures. Drawing inspiration from producers Rex Kudo and Daytrip, I focused on creating a spacious, evolving composition through creative effects, synthesizers and detailed layering."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "youtube", url: "https://www.youtube.com/watch?v=ZKp4u1lhBmw&feature=youtu.be", text: "The song, in full" },
      { type: "story", title: "About the assignment", text: "For this Collarts assignment, I was tasked with producing an original composition that explored a particular genre and its production techniques. I decided to create a chilled, atmospheric electronic track, drawing inspiration from producers such as Rex Kudo and Daytrip, whose music incorporates a lot of interesting textures, unconventional sounds and detailed production.\n\nThe main focus of my composition was sound design. Rather than relying heavily on traditional instrumentation, I wanted the textures themselves to become a defining part of the track. I experimented with different VSTs, synthesizers and effects to create sounds that felt slightly unusual but still worked together musically. This included fluttering, swelling chords, a bird-like synthesizer and a reversed piano sound that I processed using distortion and bitcrushing.\n\nAnother important element was creating a sense of space. I used reverb extensively throughout the composition, particularly on vocal textures and atmospheric sounds, to give the track a dreamy, almost heavenly feel. I also spent a lot of time experimenting with stereo imaging, using plugins such as Ozone Imager to control how wide different elements sounded. One thing I learnt was that making everything sound wide doesn't necessarily make a track sound bigger. Some sounds needed to sit closer to the centre to give the overall mix a stronger foundation.\n\nAs the track progressed, I gradually introduced additional elements to build energy without completely changing its relaxed feel. One of these was a faster arpeggiated synthesizer, which added movement and an unexpected 80s influence. Towards the end, I layered multiple instruments playing the same chords, alongside additional melodies, textures and vocal elements, to create a much fuller and more dramatic climax.\n\nI was particularly happy with how the final composition came together and how closely it reflected the aesthetic I was aiming for. The assignment gave me an opportunity to experiment with production techniques used by artists I admire, while developing my own approach to electronic music. It also reinforced my interest in creating music where atmosphere, texture and gradual progression are just as important as the melodies themselves." },
      { type: "media", kind: "image", url: "assets/genre-composition-image-4.png", text: "Excerpt from my write-up on this assignment, which can be read below." },
      { type: "links", items: [{ label: "Read my write-up here", url: "https://drive.google.com/file/d/1n_xYnjSWijCJ9nakUFifqpNe60hJUfy2/view?usp=drive_link" }] },
    ],
    credits: [],
  },
  {
    slug: "tri6production",
    title: "Tri 6 Production",
    tileTitle: "Tri 6 Production",
    category: "music",
    year: "2022",
    role: "producer",
    client: "Collarts",
    context: "A five-track EP created for my final trimester at Collarts, exploring my own electronic production style through short, atmospheric, drumless interludes.",
    cover: "assets/loops/t-hero.mp4",
    tileMedia: "assets/loops/t-hero.mp4",
    body: ["For my Trimester 6 Production assignment at Collarts, I created my Tri 6 - Portfolio, a five-track EP featuring short, experimental electronic interludes. Working one-on-one with my lecturer throughout the trimester, I focused on developing my own sound through thick basses, halftime influences, creative sound design and vocal contributions from Nastrokid, alongside a track featuring sampled Juice WRLD vocals."],
    pageModules: [
      { type: "overview" },
      { type: "media", kind: "soundcloud", url: "https://soundcloud.com/xaxtl/sets/interludes?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing", text: "Listen to the entire project here. The big project I worked towards over the final trimester." },
      { type: "story", title: "About the assignment", text: "For my final trimester production assignment at Collarts, I was given the opportunity to create a body of work in a one-on-one learning environment. Rather than following a specific genre or brief, I decided to produce a five-track EP titled Tri 6 - Portfolio, made up entirely of short, experimental interludes.\n\nThe project was heavily influenced by the electronic music I was making under my own artist name, xaxtl. I wanted to develop that sound further, focusing on thick, heavy basses, halftime influences and atmospheric textures. One of the main creative decisions was to avoid using drums altogether, instead relying on sound design, melodies and evolving textures to give each track movement and keep things interesting.\n\nThroughout the trimester, I met with my lecturer once a week in the studio to discuss ideas, work through my compositions and receive feedback. These sessions were particularly valuable because I was still responsible for producing the music myself, but had someone experienced to bounce ideas off and offer advice when needed. It gave me the freedom to experiment while also having some guidance on how to improve the tracks.\n\nVocals were another important part of the EP. Four of the five tracks featured vocals from Nastrokid, an artist I've collaborated with on other music projects. Working with his vocals was an enjoyable part of the process and gave me another creative element to build the instrumentals around. For the fourth track, I experimented with vocals taken from a leaked Juice WRLD song, which brought a different feel to the composition.\n\nA major focus throughout the project was developing my sound design and creating something that felt recognisably my own. I spent time experimenting with different sounds and production techniques, while also improving my mixing skills to make sure the heavier bass elements and atmospheric textures worked together without overwhelming each other.\n\nBeyond the actual music production, the assignment also helped me understand more about marketing myself as an artist and getting my music out to an audience. Two of the tracks, Damaged and Doomed, were eventually released on Spotify, allowing some of the work I created for university to become part of my own music catalogue.\n\nOverall, I was really happy with how the EP turned out. It was a chance to spend an entire trimester developing the type of music I genuinely enjoyed making, while receiving regular feedback and improving both my technical skills and creative direction. More than anything, the project helped me become more confident in my own production style and how I wanted my music to sound." },
      { type: "media", kind: "image", url: "assets/tri6production-image-4.png", text: "Excerpt from my write-up, which can be read below." },
      { type: "links", items: [{ label: "Read my write-up here", url: "https://drive.google.com/file/d/1Sg3jwSNU6fLpr13_jTgIBQVMouY49WhB/view?usp=drive_link" }] },
    ],
    credits: [],
  },
  {
    slug: "buisness-assignments",
    title: "Business Assignments",
    tileTitle: "Business Assignments",
    category: "university",
    year: "2022",
    role: "writer",
    client: "Collarts",
    context: "Two university music business assignments exploring artist development, marketing strategies and the planning involved in building an independent music career.",
    cover: "assets/buisness-assignments-hero.gif",
    tileMedia: "assets/buisness-assignments-hero.gif",
    body: ["For these Collarts assignments, I researched and developed two detailed artist profiles and business plans centred around Nastrokid, an independent musician I was working closely with. The projects involved researching audiences, analysing other artists, planning music releases, developing marketing strategies and exploring the financial side of the music industry, with all research and writing completed independently before the rise of AI!"],
    pageModules: [
      { type: "overview" },
      { type: "story", title: "Artist Research & Development", text: "As part of my Music Business studies at Collarts, I completed two written assignments focused on artist development and the work involved in building a career in the music industry. For both projects, I chose to focus on Nastrokid, an independent artist and close friend who I was already collaborating with on music. The first assignment involved developing an artist profile, researching his musical influences and target audience, and planning promotional strategies for his upcoming EP, Khaled Rohaim. I also researched The Kid LAROI's social media presence, analysing how he used different platforms to engage with fans and promote his music, and how similar approaches could be applied to an emerging artist." },
      { type: "media", kind: "image", url: "assets/buisness-assignments-image-3.png", text: "Target audience, excerpt." },
      { type: "story", title: "Music Business & Strategic Planning", text: "The second assignment expanded on this by developing a much more detailed artist business plan. This covered everything from branding, marketing and competitor analysis to team responsibilities, financial planning and projected cash flow. I explored the costs involved in developing an independent music career, including equipment, advertising and professional mixing and mastering. Because I was already involved in producing and arranging Nastrokid's music, preparing releases and contributing to creative decisions, I was able to apply much of the research to something I was genuinely working on rather than a hypothetical project." },
      { type: "media", kind: "image", url: "assets/buisness-assignments-image-5.png", text: "Competitor analysis, excerpt." },
      { type: "story", title: "Research, Writing & Key Takeaways", text: "One thing I particularly value about these assignments is the writing itself. Both were completed in 2022, before generative AI tools like ChatGPT became publicly available, meaning all the research, analysis, written explanations and planning were completed through my own work. Looking back, they're a good representation of my ability to research a topic, organise information, communicate ideas and develop detailed written plans. They also helped me understand the business side of music more thoroughly, particularly how much work goes into developing an artist beyond simply creating and releasing songs." },
      { type: "media", kind: "image", url: "assets/buisness-assignments-image-7.png", text: "Goal setting, excerpt. Read the entire plans below." },
      { type: "links", items: [{ label: "Artist Development Plan", url: "https://drive.google.com/file/d/1Hbg_NFLcYyk9Gb71ZbqmUr6RldUgzZ2f/view?usp=drive_link" }, { label: "Music Business Assignment", url: "https://drive.google.com/file/d/1kR8P4TCcMKNy_2LfI4Mr37Inq8QaE8fR/view?usp=drive_link" }] },
    ],
    credits: [],
  },
];

/* Shell projects keep the new channels useful while their final pages, media
   and copy are being prepared. They can be replaced with full handoffs in
   the Project Creator without changing the channel structure. */
function placeholderProject(slug, title, category, context) {
  return {
    slug, title, tileTitle: title, category,
    year: "Coming soon", role: "in development", client: "Cristian Tassone",
    context, body: [context], pageModules: [{ type: "overview" }], credits: [], placeholder: true,
  };
}

PROJECTS.push(
  placeholderProject("grand-final-coverage", "Grand Final Coverage", "sport", "A closer look at major local-football finals and the broadcast work behind them."),
  placeholderProject("commentary-support", "Commentary Support", "sport", "Match-day statistics, research and broadcast support for local football commentary teams."),
  placeholderProject("multi-sport-experience", "Multi-Sport Experience", "sport", "Camera and production work across Australian rules football, soccer and netball."),

  placeholderProject("data-extraction", "Data Extraction", "data", "Turning downloaded football data into reliable, useful datasets."),
  placeholderProject("fixture-difficulty", "Fixture Difficulty", "data", "A data-led way to compare the challenge of each team’s upcoming draw."),
  placeholderProject("stat-indexes", "Stat Indexes", "data", "Creating custom measures that turn multiple statistics into clear team comparisons."),
  placeholderProject("data-visualisation", "Data Visualisation", "data", "Presenting football analysis through clear visualisations and comparisons."),

  placeholderProject("broadcast-solutions", "Broadcast Solutions", "business", "Scorebug, live-ladder and graphics systems designed for local sports broadcasts."),
  placeholderProject("custom-software", "Custom Software Development", "business", "Purpose-built tools, dashboards and workflows for creative and sporting projects."),
  placeholderProject("music-services", "Music Production Services", "business", "Production, mixing and mastering for artists and music projects."),
  placeholderProject("creative-services", "Design & Video Services", "business", "Graphic design, social content, filming and editing for sports and creative clients."),
  placeholderProject("business-case-studies", "Business Case Studies", "business", "A collection of practical projects built around real creative and operational needs."),
  placeholderProject("work-with-me", "Work With Me", "business", "Ways to get in touch about a project, collaboration or custom solution."),

  placeholderProject("personal-introduction", "Personal Introduction", "about", "A little more about me, the work I enjoy and how I approach creative projects."),
  placeholderProject("interests-hobbies", "Interests & Hobbies", "about", "The interests outside work that continue to shape my creative ideas."),
  placeholderProject("skills-capabilities", "Skills & Capabilities", "about", "The creative, technical and analytical skills I bring to a project."),
  placeholderProject("achievements", "Achievements", "about", "Milestones and projects I am especially proud of."),
  placeholderProject("career-ambitions", "Career Ambitions", "about", "The kind of work I want to keep building towards."),
  placeholderProject("experience", "Experience", "about", "The roles, projects and hands-on work that have shaped my creative and technical experience."),
  placeholderProject("equipment-software", "Equipment & Software", "about", "The cameras, production tools and software behind my work."),
  placeholderProject("contact-me", "Contact Me", "about", "Get in touch about creative work, sport media, software or a collaboration.")
);
PROJECTS.find((project) => project.slug === "contact-me").cover = "assets/loops/contact-me-hero.mp4";
PROJECTS.push({
  ...placeholderProject("resume", "Résumé", "about", "Cristian Tassone’s résumé"),
  cover: "assets/loops/resume-hero.mp4",
  documentUrl: "assets/CRISTIAN_TASSONE_RESUME.pdf?v=portfolio-work-1",
});

function replaceProject(slug, replacement) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index >= 0) PROJECTS.splice(index, 1, replacement);
}

/* ---------------- SPORT CHANNEL ---------------- */
[
  {
    slug: "grand-final-coverage", title: "Grand Final Coverage",
    context: "A full day behind the scenes of local footy’s biggest broadcasts.",
    intro: "With GameFace, I worked on grand final broadcasts across the MPFNL, Outer East and West Gippsland Football Netball League. Each venue needed something different from me, from setting up the broadcast to getting the final interviews on camera.",
    heading: "Grand final day",
    text: "I worked on the MPFNL, Outer East and West Gippsland Football Netball League grand finals with GameFace. I was on site from setup through to the post-match coverage, and my main role changed at each venue: camera operation for the MPFNL, live scoring for Outer East, and roaming the boundary with a camera for West Gippsland. Around those jobs, I set up microphones and commentary equipment, helped coordinate the livestream, operated the on-screen scoreboard, and filmed interviews after the game. I also logged scores and stats on my phone through Stat Deck so the commentators could see them update live.",
    image: "assets/achievements-grand-final-coverage.png",
    caption: "Post-match at the MPFNL Grand Final.",
  },
  {
    slug: "commentary-support", title: "Commentary Support",
    context: "Getting the commentary team set up, informed, and ready to go on air.",
    intro: "I help the commentary team get ready before the first bounce, with match notes they can use and audio gear that’s ready to go. The aim is to give them time to focus on calling the game.",
    heading: "Before we go live",
    text: "Before a game, I prepare stats and notes the commentators can actually use on air, like recent form, key matchups and numbers worth keeping an eye on. At the venue, I set up the microphones and sound mixer, check the levels with the crew, and make sure everyone has what they need before we go live. A big part of it is giving the commentators room to focus: they should be able to spend those last few minutes getting their heads into the game, not troubleshooting a mic or searching for a stat.",
    image: "assets/commentary-support-prematch.png",
    caption: "Setting up for the pre-match broadcast.",
  },
  {
    slug: "multi-sport-experience", title: "Multi-Sport Experience",
    context: "Broadcast camera work across Australian rules football, soccer and netball.",
    intro: "Working across three sports has given me a feel for how differently each one moves. Whether I’m on a footy broadcast or setting up a remote camera courtside, I think about what viewers need to see to follow the play.",
    heading: "Behind the camera",
    text: "Through GameFace, I’ve worked on broadcasts for Australian rules football, soccer and netball. The job changes with the game. In footy, the play can spread across the whole ground, so you have to anticipate where the next kick is going. In soccer, you need to leave room in the shot for a run or a pass to develop. In netball, the ball can move through several players in seconds, so it’s about following the action without chasing every pass too tightly. I enjoy figuring out what each sport needs from the camera so the broadcast feels natural to watch.",
    image: "assets/multi-sport-remote-netball.png",
    caption: "Setting up a remote camera for netball.",
  },
].forEach(({ slug, title, context, intro, heading, text, image, caption }) => {
  replaceProject(slug, {
    slug, title, tileTitle: title, category: "sport", year: "2024 —", client: "GameFace", role: "production", context,
    cover: `assets/loops/${slug}-hero.mp4`,
    tileMedia: `assets/loops/${slug}-hero.mp4`,
    pageModules: [
      { type: "overview", copy: intro },
      { type: "story", title: heading, text },
      { type: "media", kind: "image", url: image, text: caption },
    ],
  });
});

/* ---------------- DATA CHANNEL — first complete project pass ---------------- */
replaceProject("data-extraction", {
  slug: "data-extraction",
  title: "Data Extraction",
  tileTitle: "Data Extraction",
  category: "data",
  year: "2025 — now",
  role: "data collection · analysis",
  client: "Local Footy Hub · GameFace",
  context: "How I turn downloaded football data into clean, structured information that can be used for analysis, articles and custom tools.",
  cover: "assets/loops/data-extraction-hero.mp4",
  body: ["Most of the work behind my football analysis happens before I start looking for trends. I download the source data I need, then organise, clean and reshape it in Excel so it can be used for analysis, articles and custom software."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "From raw data to usable information", text: "The information I work with can include match results, team statistics, player statistics and ladder data. Before it can be properly analysed, it needs to be organised into a consistent and usable format.\n\nI use Excel to sort, clean and structure the data around the task at hand. That can mean removing unnecessary information, checking that team and round data match correctly, separating it into useful categories and preparing it for a particular article, ranking or tool." },
    { type: "media", kind: "image", url: "assets/data-extraction-image-3.png", text: "The source data I see in the portal" },
    { type: "story", title: "Custom parsers and tools", text: "Once the data is clean, I can use it in different ways. Sometimes that means formulas, spreadsheets and dashboards. Other times, I use AI to help build custom software that can parse the information, isolate particular details and create more useful outputs.\n\nThis makes it easier to move from a large raw dataset to something practical, whether that is an article, a ranking, a visualisation or a specialised analysis tool." },
    { type: "story", title: "Breaking down season margins", text: "I built this tool to break down winning and losing margins across a full season. Like How2Win, it starts with raw match results, but this one groups the results by team so I can compare how sides perform in close games and blowouts. The screenshots below show how I go from pasting in the results to comparing every team’s season, then drilling into one team’s round-by-round margins." },
    { type: "media", kind: "image", url: "assets/data-extraction-margin-input.png", text: "Pasting in the raw data... then pressing Analyse Results." },
    { type: "media", kind: "image", url: "assets/data-extraction-margin-season.png", text: "Each team’s season margin breakdown" },
    { type: "media", kind: "image", url: "assets/data-extraction-margin-team.png", text: "Team-specific margin breakdowns" },
  ],
  credits: [],
});

Object.assign(PROJECTS.find((project) => project.slug === "match-analysis"), {
  title: "Team Analysis",
  tileTitle: "Team Analysis",
  cover: "assets/team-analysis-hero.gif",
  tileMedia: "assets/team-analysis-hero.gif",
  role: "analysis",
  client: "GameFace · Local Footy Hub",
  context: "Analysing local-football statistics to break down team and player performance, identify trends and provide useful insights for coaches, commentators and articles.",
  body: ["Detailed stat analysis is common in the AFL, but in local footy it is far less available. I use the data that is available to break down teams, players and opponents, then turn the findings into useful reports, articles and broadcast discussion."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Finding the patterns", text: "One of the things I find most interesting about local football is how much useful information can sit below the ladder and final scores. I compare performances across multiple rounds, look at the difference between wins and losses, and identify trends that are not immediately obvious.\n\nThe goal is to move beyond a broad judgement of whether a team is good or bad. Instead, I look for the areas that explain how it plays, where it is strong, where it is vulnerable and what could matter in a specific matchup." },
    { type: "media", kind: "image", url: "assets/match-analysis-image-3.png", text: "An excerpt from a Karingal player deep dive I made. Redacted stats." },
    { type: "story", title: "Team and player breakdowns", text: "A big part of this work is detailed team and player analysis. I look at strengths and weaknesses, game style, efficiency, individual performances and how sides match up against each other. I have also prepared deeper reports for coaches and commentators, while keeping sensitive information private where appropriate." },
    { type: "media", kind: "image", url: "assets/match-analysis-image-5-karingal.png", text: "Karingal benchmarked against ladder leaders Chelsea. Redacted stats." },
    { type: "story", title: "Example documents", text: "Below are two documents I prepared for a Footy Show deep dive, where we took a closer look at Karingal’s season. The player deep dive is nine pages long and goes into a lot of detail. Some statistics are blurred out of respect for the club and to keep certain information private." },
    { type: "links", items: [
      { label: "Karingal — Player Deep Dive", url: "https://drive.google.com/file/d/1beNkmVtmPHVyVSFmYxJjTc_FxmOYpzr7/view?usp=drive_link" },
      { label: "Karingal — Team Deep Dive", url: "https://drive.google.com/file/d/1v4aDUpSNHr0EAQu6aHfyDsfjOqL_LKu5/view?usp=drive_link" },
    ] },
  ],
});

Object.assign(PROJECTS.find((project) => project.slug === "how2win-analyser"), {
  client: "Personal",
  pageModules: [
    { type: "overview" },
    { type: "gallery", items: [
      { src: "assets/how2win-gallery-2-1.png", context: "Setting up the competition data and ladder" },
      { src: "assets/how2win-gallery-2-2.png", context: "Comparing a specific matchup and its selected keys to victory" },
      { src: "assets/how2win-gallery-2-3.png", context: "Finding recent-form anomalies and useful stat combinations" },
    ] },
    { type: "story", title: "A 10-step evidence process", text: "How2Win is a 10-step football data analyser built to break down a matchup and identify what each team needs to do to win. It moves through the evidence in sequence: ladder, season results, finals teams, team statistics, validation, matchups, recommended stats, analysis, findings and a final report.\n\nOnce the source data is loaded, I can select a matchup and compare how each side performs in wins and losses, their recent form, head-to-head context and the statistical trends that have the biggest impact on results." },
    { type: "media", kind: "image", url: "assets/how2win-mpfnl-grand-final-1.png", text: "A How2Win data pack prepared for the MPFNL Division 2 Grand Final commentary team." },
    { type: "media", kind: "image", url: "assets/how2win-mpfnl-grand-final-2.png", text: "More from the document..." },
    { type: "links", items: [{ label: "Read the full Grand Final data pack (PDF)", url: "assets/MPFNL_Division_2_Grand_Final_How_to_Win.pdf" }] },
    { type: "story", title: "Building the winning edge", text: "Rather than simply naming the better team, the tool identifies specific targets and combinations that could decide the game. It can highlight the stat levels a side needs to reach, the areas where an opponent is vulnerable and notable changes in recent form.\n\nThe final step generates a shareable report that brings the key findings together. It gives me a stronger foundation for predictions, articles and commentary preparation, while still leaving room for context such as team news, venue conditions and late changes." },
    { type: "media", kind: "image", url: "assets/how2win-analyser-image-4.png", text: "Excerpt from a How2Win article I did for the MPFNL." },
  ],
  storyModules: [],
});

replaceProject("fixture-difficulty", {
  slug: "fixture-difficulty",
  title: "Fixture Difficulty",
  tileTitle: "Fixture Difficulty",
  category: "data",
  year: "2025 — now",
  role: "analysis · visualisation",
  client: "Local Footy Hub · GameFace",
  context: "An Excel-based ranking system that compares upcoming draws and shows which teams face the easiest and toughest starts to a season.",
  cover: "assets/fixture-difficulty-hero.gif",
  tileMedia: "assets/fixture-difficulty-hero.gif",
  body: ["Fixture Difficulty is a system I built in Excel to compare how challenging each team’s upcoming schedule is. It turns a list of opponents into a clear ranking that helps explain which clubs have a favourable draw and which face the toughest early stretch."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Turning a fixture into a ranking", text: "Every team receives a rating based on the previous season’s final ladder position. Playing that opponent at home uses their rating, while playing away adds 30 percent to account for the extra challenge.\n\nA club’s Fixture Difficulty Score is the average of those opponent ratings across its first six games. This creates a simple, consistent way to compare early-season draws across an entire competition." },
    { type: "gallery", items: [
      { src: "assets/fixture-difficulty-gallery-2-1.jpg", context: "SFNL Division 1 fixture ranking, Rounds 1–6" },
      { src: "assets/fixture-difficulty-gallery-2-2.jpg", context: "How the Fixture Difficulty Score is calculated" },
    ] },
    { type: "story", title: "Using the findings", text: "The rankings give fixture discussions more context than simply listing upcoming opponents. They can show where a club has an opportunity to build momentum, where a strong start may be tested, and how the draw could affect a finals race.\n\nI use the findings as the basis for Local Footy Hub articles and graphics, turning the rankings into a clearer story about the season ahead." },
    { type: "links", items: [
      { label: "Read related Fixture Difficulty coverage", url: "https://localfootyhub.com.au/stream/watch/64a326806a664fafb6d761dda35f77aa" },
      { label: "Read related Fixture Difficulty coverage", url: "https://localfootyhub.com.au/stream/watch/c60a5f37811a46eaaf8b796b54f63154" },
    ] },
  ],
  credits: [],
});

replaceProject("stat-indexes", {
  slug: "stat-indexes",
  title: "Stat Indexes",
  tileTitle: "Stat Indexes",
  category: "data",
  year: "2025 — now",
  role: "analysis · visualisation",
  client: "Local Footy Hub · GameFace",
  context: "Custom statistical ratings that combine multiple measures into clear, comparable scores for local-football teams.",
  cover: "assets/loops/stat-indexes-hero.mp4",
  body: ["Stat Indexes combine a range of related measures into a single rating, making it easier to compare teams in specific areas of the game and turn raw numbers into useful stories."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Making comparisons clearer", text: "Raw statistics are useful, but they can be difficult to compare when several different factors matter at once. I build custom indexes that combine the relevant measures into one clearer score, then use the result to rank teams and identify strengths and weaknesses.\n\nThe purpose is not to replace the individual statistics. It is to give them context, make comparisons easier and create a starting point for a deeper story." },
    { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-5-1.png", text: "Excerpt from a Security Score article." },
    { type: "media", kind: "image", url: "assets/local-footy-hub-gallery-5-2.png", text: "Another excerpt from the article." },
    { type: "story", title: "Security Score", text: "The Security Score measures defensive performance across six key areas: intercept possessions, tackles, back turnovers, smothers, spoils and disposal efficiency. It combines ball-winning measures with defensive lapses, because both affect how securely a team defends.\n\nBack turnovers are penalised heavily, as losing the ball in defence can be especially costly. The figures are averaged across games played, producing a score that can be used to rank teams and then investigate what is driving their defensive performance." },
    { type: "story", title: "From ratings to stories", text: "Once an index is built, it becomes the foundation for articles, graphics and broadcast discussion. I can look beyond the ranking itself, explain why a team rates highly or poorly, and compare the score with ladder position, recent form or a specific matchup." },
    { type: "links", items: [
      { label: "Read related Stat Index coverage", url: "https://localfootyhub.com.au/stream/watch/e6f12221cde94e2c9b3f454106658330" },
      { label: "Read related Stat Index coverage", url: "https://localfootyhub.com.au/post/1ff0b180baa644f696fda0df748fb7b4" },
    ] },
  ],
  credits: [],
});

replaceProject("data-visualisation", {
  slug: "data-visualisation",
  title: "Data Visualisation",
  tileTitle: "Data Visualisation",
  category: "data",
  year: "2025 — now",
  role: "analysis · design",
  client: "Local Footy Hub · GameFace",
  context: "Turning football analysis into clear charts, graphics and data handoffs that make complex information easy to understand and use.",
  cover: "assets/loops/data-visualisation-hero.mp4",
  body: ["Data is only useful if people can understand it. I turn analysis into charts, comparison graphics, broadcast slides and simple data handoffs that make the most important patterns clear and useful."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Making the numbers readable", text: "When there is a lot of information to communicate, presentation matters. I use visual design to show the most important patterns, whether that is a comparison between teams, a ranking, a trend across a season or a breakdown of an upcoming matchup.\n\nThe aim is to give people a quick way into the data without losing the detail behind it. Some of these pieces are made as handoffs for MPFNL Footy Show hosts, giving them simple facts, strengths, weaknesses and talking points they can quickly understand and use on air." },
    { type: "gallery", items: [
      { src: "assets/data-visualisation-gallery-3-1.jpg", context: "MPFNL top-three-player handoff for Footy Show hosts" },
      { src: "assets/data-visualisation-gallery-3-2.jpg", context: "Tyabb and Hastings comparison handoff" },
      { src: "assets/data-visualisation-gallery-3-3.jpg", context: "Frankston YCW and Dromana comparison handoff" },
      { src: "assets/match-analysis-gallery-9-1.png", context: "Deep dive for the WGFNL Grand Final" },
      { src: "assets/match-analysis-gallery-9-2.png", context: "Data visualisation from 2025" },
      { src: "assets/match-analysis-gallery-9-3.png", context: "Data visualisation from 2025" },
      { src: "assets/match-analysis-gallery-9-4.png", context: "Data visualisation from 2025" },
      { src: "assets/match-analysis-gallery-9-5.png", context: "Deep dive for the WGFNL Grand Final" },
      { src: "assets/match-analysis-gallery-9-6.png", context: "Data analysis from 2025" },
    ] },
  ],
  credits: [],
});

/* These tools also belong in Software. Their primary category remains Data,
   so their case-study copy has one source of truth while both channels can
   surface the same project. */
Object.assign(PROJECTS.find((project) => project.slug === "gf-studio"), {
  cover: "assets/gf-studio-hero.gif",
  tileMedia: "assets/gf-studio-hero.gif",
});

Object.assign(PROJECTS.find((project) => project.slug === "stat-deck"), {
  cover: "assets/stat-deck-hero.gif",
  tileMedia: "assets/stat-deck-hero.gif",
});

["stat-deck", "pound-for-pound-website", "how2win-analyser", "live-ladder"].forEach((slug) => {
  const project = PROJECTS.find((item) => item.slug === slug);
  if (project) project.additionalChannels = [...new Set([...(project.additionalChannels || []), "software"])];
});

/* ---------------- ABOUT CHANNEL ---------------- */
replaceProject("skills-capabilities", {
  slug: "skills-capabilities", title: "Skills & Capabilities", tileTitle: "Skills & Capabilities", category: "about", year: "2017 — now", role: "creative · technical · analytical", client: "personal development",
  context: "My skill set is deliberately broad.", cover: "assets/loops/skills-capabilities-hero.mp4",
  body: ["I work across music production, filming, editing, graphic design, sports media, data analysis and the custom software that supports those areas. That range comes from being curious enough to try things, then sticking with them long enough to make them useful."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Built by making", text: "Music production gave me a strong technical foundation: recording, mixing, mastering, sound design and working with tools such as Logic Pro and Pro Tools. From there, I kept expanding into visual work, learning to film, edit and build graphics that support the music and sport projects I was already involved in.\n\nMore recently, I have combined that creative side with sport statistics, Excel, AI-assisted development and web tools. I enjoy being able to move between the idea, the analysis and the finished result instead of treating each part as a completely separate job." },
    { type: "media", kind: "image", url: "assets/skills-capabilities-image-3.jpg", text: "I make stuff" },
    { type: "story", title: "Learn more", text: "Click through my project channels to see the kind of stuff I make in my spare time..." },
  ], credits: [],
});

replaceProject("achievements", {
  slug: "achievements", title: "Achievements", tileTitle: "Achievements", category: "about", year: "2021–2023", role: "student", client: "university",
  context: "The achievements I value most are the ones that have come from turning a personal interest into real work.",
  cover: "assets/loops/achievements-hero.mp4",
  body: ["That includes graduating from Collarts, contributing across GameFace broadcasts and production, building tools that get used in a live sporting context, and seeing music projects reach an audience."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "My Bachelor’s degree", text: "Completing my degree gave me confidence in the studio and a clearer sense of the kind of work I wanted to make. It also connected the technical side of music with the creative side, which has carried into every other project on this site. Learning how the music industry works behind the scenes gave me a better idea of what to expect in my professional life." },
    { type: "media", kind: "image", url: "assets/about-achievements-image.png", text: "Graduating from Collarts with a Bachelor of Arts in Music Production in 2023." },
    { type: "story", title: "Certificate III in Sport and Recreation", text: "I completed my Certificate III in Sport and Recreation in Year 12. A big part of the course was learning how to teach sport to other students. That meant planning an activity, explaining the rules or demonstrating a drill, then making sure everyone could take part, even if they hadn’t played the sport before. It made me think about how much the person running a session can shape whether people feel comfortable getting involved.\n\nIt’s been great to go from studying sport at school to working in local sport now. What I do on game day is different from running a session for students, but some of the same things matter: communicating clearly, being organised and paying attention to what people around you need." },
    { type: "story", title: "Grand Final Coverage", text: "I worked the full day on site at each of the MPFNL, Outer East and West Gippsland Football Netball League grand finals with GameFace. My main role was camera operation for the MPFNL, scoring for Outer East and roaming camera along the boundary for West Gippsland. For all three, I prepared stats for the commentators, then scored live on my phone using Stat Deck so they could see the stats update during the game. I also helped coordinate the livestream, ran the on-screen scoreboard, set up the commentary gear and microphones, filmed post-match interviews and ran around the venue helping wherever I was needed." },
    { type: "media", kind: "image", url: "assets/achievements-grand-final-coverage.png", text: "Grand final coverage with GameFace" },
    { type: "media", kind: "image", url: "assets/achievements-division-one-stat-deck.png", text: "Stat Deck from the Division One Grand Final" },
    { type: "links", items: [{ label: "Explore Stat Deck", url: "#/software/stat-deck", sameTab: true }] },
    { type: "story", title: "Stepping Into a Team Leader Role at GameFace", text: "I started at GameFace as a camera operator. My focus was on the game in front of me: following the play, getting the shots we needed and doing my part for the broadcast. Stepping into a team leader role meant looking beyond my own camera and thinking about what the whole crew needed to get through a game day.\n\nI now help organise the crew, make sure people know what they’re doing and work out what needs to happen next when plans change. I still enjoy the hands-on work, and knowing what it’s like behind the camera helps me understand what the crew needs from me. Being trusted with more responsibility is something I’m proud of, and I’m looking forward to starting a new role at GameFace in 2027." },
    { type: "media", kind: "image", url: "assets/achievements-mpfnl-ceremony.png", text: "Post match ceremony for MPFNL Grand Final" },
    { type: "story", title: "Getting My Music Played on Radio", text: "One of the highlights of working on Nastrokid’s Khaled Rohaim EP was hearing our music played on radio. I’d helped produce some of the tracks, mixed and mastered the EP, and worked on the visuals and promotion around the release. After spending so much time hearing those songs in a session or checking a mix, it was pretty cool to hear them in a completely different setting.\n\nWe put the EP out independently, so getting radio play was a nice moment for both of us. It meant the music had made it beyond the people we’d shared it with ourselves, and that someone could come across it just by having the radio on." },
    { type: "media", kind: "spotify", url: "https://open.spotify.com/album/3NODDyIZ0RgfJglCtncIIS", text: "Listen to the radio spot" },
  ], credits: [],
});

replaceProject("career-ambitions", {
  slug: "career-ambitions", title: "Career Ambitions", tileTitle: "Career Ambitions", category: "about", year: "now → next", role: "creative · sport media · software", client: "the future",
  context: "I want to keep working in roles where creative production, sport and technology overlap. Keeping my scope broad will help that for sure.",
  cover: "assets/loops/career-ambitions-hero.mp4",
  body: ["I am interested in making the sports-media experience feel more thoughtful, whether that is through better broadcasts, stronger storytelling, useful analysis or tools that give people more information in the moment. And I'm a sucker for creating original content. Whether that be visually, or sonically."],
  pageModules: [
    { type: "overview" },
    { type: "story", title: "Making work my own", text: "Some of my favourite work at GameFace has come from ideas I took it upon myself to build, like the Scorebug and the tools I use to work with footy stats. I enjoy figuring out how to make a job easier or more interesting. If the tools I’m given don’t quite do what I need, I’d rather see if I can build my own. That could be something as simple as a rostering tool that helps me keep track of who’s worked which shifts." },
    { type: "story", title: "The vision", text: "In ten years, I’d like to be doing work I enjoy enough that a good day hardly feels like work. I’d love for software and music to become part of how I make a living, and to have the flexibility to run with my own ideas. I don’t have a specific job title in mind. I’d rather be somewhere I can keep making things, solve problems my own way and still enjoy the process." },
    { type: "media", kind: "image", url: "assets/career-ambitions-image-4.png", text: "Deal or No Deal" },
    { type: "media", kind: "image", url: "assets/career-ambitions-image-5.png", text: "Ah" },
    { type: "media", kind: "image", url: "assets/career-ambitions-image-6.png", text: "Sorry" },
    { type: "media", kind: "image", url: "assets/career-ambitions-image-7.png", text: "Okay" },
  ], credits: [],
});

replaceProject("experience", {
  slug: "experience", title: "Experience", tileTitle: "Experience", category: "about", year: "2017 — now", role: "production · camera · data", client: "GameFace · independent",
  context: "Most of my experience has been hands-on.", cover: "assets/loops/experience-hero.mp4",
  body: ["At GameFace, I have worked across camera operation, studio and broadcast production, live scoring, graphics, statistics and content preparation. Outside those roles, I have kept building music, video, design and software projects independently."],
  pageModules: [
    { type: "overview" },
    { type: "experience", title: "Experience", items: [
      { period: "2025 — now", role: "Team Leader", org: "GameFace Media", points: ["Support camera operators across designated regions on game day", "Run camera-operation training for new team members", "Assist with producing the SFNL Footy Show on Monday nights"] },
      { period: "2024 — 2025", role: "Camera Operator", org: "GameFace Media", points: ["Film Australian Rules games across metro Melbourne leagues", "Deliver and upload game footage to the server on deadline", "Liaise with match-day officials and umpires"] },
      { period: "2022 — now", role: "Warehouse", org: "Nason Engine Parts", points: ["Order picking, finished-goods production and assembly", "Coordinate stock takes and work across departments"] },
      { period: "2017 — now", role: "Team Member", org: "Coles Supermarkets", points: ["Vendor-goods receipt and stock replenishment", "Cross-skilled across multiple departments"] },
    ] },
    { type: "story", title: "GameFace - Team Leader", text: "Working in local sport has taught me to be reliable on game day, communicate clearly and understand how many moving parts sit behind a finished broadcast. It has also given me a place to test ideas in the real world, from on-screen graphics and live ladders to data handoffs for commentators." },
    { type: "media", kind: "image", url: "assets/experience-image-4.png", text: "View from the commentary box, MPFNL Grand Final Day" },
    { type: "story", title: "Nason - Warehouse", text: "My main responsibilities in the warehouse are carrying out rolling stocktakes and putting stock away in the correct locations. Stocktake can be tedious, especially when counts don’t match, but it’s taught me to stay focused through repetitive work, double-check my counts and work through discrepancies." },
    { type: "media", kind: "image", url: "assets/experience-image-6.png", text: "Exactly 1 tonne" },
    { type: "story", title: "Coles - Supermarkets", text: "I've worked at Coles for 10 years. The only reason I want to highlight it is because it is a good example of my work ethic. Good staff discount too." },
  ], credits: [],
});

/* ------------------------------------------------------------ */
const ABOUT = {
  portrait: "assets/portrait.jpg",
  lead: "I'm Cristian Tassone, a Melbourne-based creative working across music, video, design and sport.",
  body: [
    "I hold a Bachelor of Arts in Music Production and a Certificate III in Sport and Recreation.",
    "I'm passionate about experimenting with new ideas, branching out creatively, and finding ways to bring them together. By combining my formal education with the skills I've taught myself, I'm always on the lookout for ways to elevate my personal projects and improve the way I work.",
  ],
  experience: [
    { role: "Team Leader", org: "GameFace Media", period: "2025 — now",
      points: ["Support camera operators across designated regions on gameday", "Run camera-operation training for new team members", "Assist producing the SFNL Footy Show on Monday nights"] },
    { role: "Camera Operator", org: "GameFace Media", period: "2024 — 2025",
      points: ["Film Aussie Rules games across metro Melbourne leagues", "Deliver and upload game footage to server on deadline", "Liaise with match-day officials and umpires"] },
    { role: "Warehouse", org: "Nason Engine Parts", period: "2022 — now",
      points: ["Order picking, finished-goods production and assembly", "Stock-take coordination, cross-skilled across departments"] },
    { role: "Team Member", org: "Coles Supermarkets", period: "2017 — now",
      points: ["Vendor goods receipt and stock replenishment", "Cross-skilled across multiple departments"] },
  ],
  tools: ["logic pro", "final cut pro", "photoshop", "lightroom", "snapseed", "ai voice conversion", "javascript", "spotify canvas"],
};

/* Admin previews may load a local snapshot. The normal portfolio always uses
   this source file, so a stale browser draft can never hide source updates. */
try {
  const adminPreview = new URLSearchParams(location.search).has("preview");
  const published = adminPreview ? JSON.parse(localStorage.getItem("ct-portfolio-preview-v1") || "null") : null;
  if (adminPreview && published?.projects && Array.isArray(published.projects)) {
    PROJECTS.splice(0, PROJECTS.length, ...published.projects);
    if (published.site) Object.assign(SITE, published.site);
    if (published.about) Object.assign(ABOUT, published.about);
    if (published.categories) Object.entries(published.categories).forEach(([id, values]) => {
      if (CATEGORIES[id]) Object.assign(CATEGORIES[id], values);
    });
  }
} catch (_) {
  /* localStorage is unavailable in a restricted file:// context */
}
