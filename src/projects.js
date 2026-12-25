// Every project in the showcase. Display order and filter types are in `final` at the bottom.
// view: live = iframe of a deployed site, local = iframe of a build in public/p/<slug>/,
//       video = media file, collage = several images in a grid. noFrame = site refuses to be embedded.
// Cards play an animated preview from previews/<id>.webp when it exists, else shots/<id>.webp.

const live = (id, cat, title, kind, url, desc, tags, extra = {}) => ({ id, cat, title, kind, desc, tags, view: 'live', url, ...extra });
const local = (id, cat, title, kind, desc, tags, extra = {}) => ({ id, cat, title, kind, desc, tags, view: 'local', slug: id, ...extra });
// repo: screenshots plus a link to the code (for projects with no web build)
const repo = (id, cat, title, kind, desc, tags, images, url) => ({ id, cat, title, kind, desc, tags, view: 'collage', images, url });
const gh = (name) => `https://github.com/Aayushchouhan24/${name}`;
const npm = (name) => `https://www.npmjs.com/package/${name}`;
// readme: the repo's rendered README (public/readme/<code>.html) is the demo
const rd = (id, cat, title, kind, code, desc, tags, extra = {}) => ({ id, cat, title, kind, desc, tags, view: 'readme', code, url: gh(code), ...extra });
// pkg: npm library with no live demo: a static package card (public/npm/<id>.webp), OPEN goes to npmjs.com
const pkg = (id, title, kind, name, desc, tags, extra = {}) => ({ id, cat: 'lib', title, kind, desc, tags, view: 'npm', url: npm(name), shot: `npm/${id}.webp`, ...extra });
// info: private, internal or offline work with nothing to embed
const info = (id, cat, title, kind, desc, tags, extra = {}) => ({ id, cat, title, kind, desc, tags, view: 'info', ...extra });

const defs = [
  live('blob-mixer', '3d', 'Blob Mixer', 'Three.js experiment', 'https://blob-new.vercel.app/', 'A wobbly shader sphere with mixable colours.', ['GLSL'], { repo: gh('BlobNew') }),
  local('sheryjs2', '3d', 'Shery.js 2', 'Animation library · all features', 'Every feature of my rewritten Shery.js library running live: shader image effects, gooey slider, cursor follower, magnets, masker, media circle, firework trail and a 3D viewer. Open the debug panel to tune any effect.', ['Shery.js', 'Three.js', 'GLSL', 'GSAP']),
  local('prism-drape', '3d', 'Prism Drape', 'Cloth simulation · Tweakpane', 'My Verlet cloth with a thin-film holographic shader: grab and throw it, drop any image to print it on the foil, and tune gravity, wind, pins, film thickness, glitter and light live in the Tweakpane panel. Copy config exports the look.', ['Three.js', 'GLSL', 'Tweakpane']),
  live('immersive-g', '3d', 'Immersive Garden', 'Three.js · scroll', 'https://immersive-g-nu.vercel.app/', 'An immersive scroll-driven 3D garden with smooth Lenis scrolling and GSAP choreography.', ['Three.js', 'GSAP', 'Lenis']),
  local('animal-futures', '3d', 'Animal Futures', 'R3F · storytelling', 'An explorable 3D world-builder site: switch worlds, look around isometric cities, with sound.', ['R3F', 'GSAP']),
  live('peachworld', '3d', 'Peachworld', 'Three.js · storytelling', 'https://peachworld.vercel.app/', 'A scroll-driven 3D world rebuilt from a no-code site to learn how its scenes were combined.', ['Three.js', 'GSAP']),
  live('effectshow', '3d', 'EffectShow', 'Shaders · vision', 'https://effectshow.vercel.app/', 'Three.js and GLSL visual effects driven by MediaPipe hand and face tracking and audio, tuned live with Leva.', ['Three.js', 'MediaPipe', 'GLSL']),
  live('the-bride', '3d', 'The Bride', 'Three.js · 3D carousel', 'https://the-bride.vercel.app/', 'A 3D image carousel with shader transitions.', ['Three.js', 'GSAP']),
  live('src', 'prod', 'Sheryians Research Club', 'Production · src.sheryians.com', 'https://src.sheryians.com/', 'Invite-only project platform for the Sheryians Research Club, with real-time collaboration, plus its Three.js and GSAP landing site.', ['Next.js', 'Socket.IO', 'Three.js']),
  live('sheryians-editor', 'ai', 'Sheryians Editor', 'AI video editing', 'https://sheryians-editor.vercel.app/', 'Turns raw talking-head footage into a premium editorial edit: captions that light up as spoken, emphasis boxes, B-roll and music, rendered with Remotion.', ['Remotion', 'Claude', 'ffmpeg']),
  live('mrbot', 'prod', 'Mr. Bot', 'Production · Discord bot', 'https://mrbot.aayushchouhan.in/', 'A multipurpose Discord bot with a web dashboard: custom commands in its own scripting language, per-command permissions, tickets, levels, reaction roles, moderation and temporary voice channels. Press VIDEO for a tour of the dashboard behind the login.', ['discord.js', 'Node.js', 'Dashboard'], { photos: ['media/mrbot-dashboard.mp4'] }),
  live('limitless-reign', 'ai', 'Limitless Reign', 'Discord MCP platform', 'https://limitless-reign.onrender.com/', 'Lets Claude, ChatGPT or Cursor run a Discord server in plain language through 280+ MCP tools, with a dashboard for analytics and security. The MCP server is open source on npm.', ['MCP', 'discord.js', 'TypeScript'], { repo: gh('limitless-reign-mcp') }),
  local('cyrba', 'ai', 'Can You Be Replaced By AI?', 'AI research pipeline', 'Scores how exposed a job is to AI. A research engine searches the web through a SearXNG pool, reads real articles with Playwright and streams a risk score, timeline and plan back over SSE. Add your own AI key (Groq and Gemini have free tiers) with the AI key button.', ['React', 'Express', 'Playwright', 'SSE']),
  { id: 'judge0-lean', cat: 'hw', title: 'judge0-lean', kind: 'Code-execution engine', desc: 'A faster, leaner drop-in for Judge0 CE: same API, Redis only (no Postgres), compiles once per batch, runs test cases in parallel, sandboxes with isolate 2 on cgroup v2 and runs on Kubernetes (EKS). It runs in production for Sheryians behind an API key, so the video shows its usage dashboard: traffic, executions per language, verdicts, live logs and a test run.', tags: ['Docker', 'Kubernetes', 'Redis', 'isolate'], view: 'video', keyed: true, src: 'media/judge0-dashboard.mp4', url: gh('judge0-lean'), code: 'judge0-lean' },
  local('wanderbots', 'ai', 'Wanderbots', 'Minecraft bots', 'Minecraft bots that join any server and behave like real players, managed from this web panel (running here in demo mode with sample bots). In AI mode Claude plays: it reads its stats, crafts, mines, fights and chats, with a memory that survives restarts.', ['mineflayer', 'Claude', 'Node.js'], { repo: gh('Wanderbots') }),
  { id: 'autosocial', cat: 'ai', title: 'AutoSocial', kind: 'AI · 24/7 clip farm', desc: 'Watches Twitch and YouTube streams, detects highlight moments live, and has Claude judge, edit and schedule them as vertical clips.', tags: ['Claude', 'ffmpeg', 'Next.js'], view: 'video', src: 'media/autosocial.mp4', shot: 'media/autosocial.webp' },
  local('id-card-3d', '3d', '3D ID Card', 'R3F · physics', 'An interactive 3D ID card on a lanyard, used offline at Sheryians events.', ['R3F', 'Rapier']),
  local('infinite-landing', 'ai', 'Infinite Landing Pages', 'Procedural engine', 'A deterministic procedural landing page engine: every seed builds a different brand with its own 3D world as the hero, then a full scrolling page (features, product, numbers, customers, pricing) with its own fonts, colours and layout. The world turns and drifts as you scroll. Try the Random button.', ['R3F', 'GSAP', 'Zustand']),
  local('creative-lab', '3d', 'The Creative Lab', 'Creative site', 'A motion-heavy landing site for the Sheryians Creative School.', ['Vite', 'Lenis', 'GSAP']),
  live('lando', '3d', 'Lando Norris clone', 'Creative site recreation', 'https://landonorris-clone-iota.vercel.app/', 'A recreation of the LN4 landing experience with its motion and layout.', ['GSAP', 'Creative dev']),
  live('aliens-tattoo', '3d', 'Aliens Tattoo', 'R3F client site', 'https://alienstattoo.vercel.app/', 'A 3D React Three Fiber site for a tattoo studio.', ['R3F', 'Tailwind']),
  local('scrollforge', '3d', 'ScrollForge', 'Scroll storytelling', 'A single-page cinematic story where every frame follows your scroll.', ['GSAP', 'ScrollTrigger']),
  local('gpu-trail', '3d', 'GPU Trail', 'Three.js library', 'A lag-free mouse trail texture for Three.js, drawn on the GPU with framebuffers.', ['Three.js', 'GLSL']),
  local('macropad', 'hw', 'MacroPad', 'ESP32-C3 + Electron app', 'My open-source 10-key wireless macro keyboard: ESP32-C3, a rotary encoder with volume, scroll, zoom and brightness modes, and Bluetooth LE or USB-C at the same time (USB wins when plugged in). The Electron configurator maps keys, combos, media keys, text macros and app launches, with profiles and a live serial monitor. Press APP to try it here.', ['ESP32-C3', 'Electron', 'BLE'], { slug: 'macropad-app', repo: gh('MacroPad'), photos: ['media/macropad-app-demo.mp4', 'media/macropad-desk.mp4'], photosFirst: true, code: 'MacroPad' }),
  { ...repo('esp-screen', 'hw', 'ESP32 Screen Streamer', 'Win32 app + M5StickC', 'Streams a Windows desktop to an M5StickC Plus2 over Wi-Fi in real time: native Win32 app with auto-discovery, multi-monitor, cursor capture and 15 to 60 FPS.', ['C++', 'Win32', 'ESP32'], ['media/espscreen-app.mp4', 'media/espscreen-m5-hand.mp4', 'media/espscreen-side-by-side.webp', 'media/espscreen-m5stick-display.webp'], gh('ESP32-Screen-Mirroring')), code: 'ESP32-Screen-Mirroring' },
  local('eink', 'hw', 'E-Ink Anime Display', 'ESP32 · e-ink', 'An ESP32 with a 2.9" e-ink display showing AI-generated anime art, dithered to 1-bit, paired with anime quotes. Configured over Web Bluetooth from its dashboard. Press APP to try the dashboard here (demo mode, no login).', ['ESP32', 'Web Bluetooth', 'Node.js'], { photos: ['media/eink-photo-3.webp', 'media/eink-photo-1.webp', 'media/eink-photo-2.webp', 'media/eink-photo-4.webp'], shot: 'media/eink-photo-3.webp', photosFirst: true, code: 'SmartEInkQuotes' }),
  live('esp-website', 'hw', 'ESP32 Web Server via Bluetooth', 'ESP32-C3', 'https://esp-web-deoloy.vercel.app/', 'Configure an ESP32-C3 over Web Bluetooth and upload a website into its 1.5 MB flash; it serves the site over Wi-Fi while BLE stays live.', ['ESP32-C3', 'Web Bluetooth'], { code: 'ESP32Website' }),
  live('esp-controller', 'hw', 'ESP32 Robot Controller', 'Web Bluetooth gamepad', 'https://esp-controller.vercel.app/', 'A mobile-first virtual gamepad that drives an ESP32 robot over Web Bluetooth, with light control and auto-stop.', ['ESP32', 'Web Bluetooth', 'React'], { code: 'esp-controler' }),
  live('shader3', '3d', 'Shader3 Demo', 'Three.js library', 'https://shader3.vercel.app/', 'My library that extends Three.js built-in materials with custom shader hooks and a set of noise functions, with this demo site. Shery.js 2 uses it.', ['Three.js', 'GLSL', 'npm'], { repo: gh('shader3'), photos: ['media/shader3-demo.mp4'], code: 'shader3' }),
  live('sketch-to-real', 'ai', 'Sketch to Real', 'AI image generation', 'https://ai-sketch-image.vercel.app/', 'Draw a rough sketch, add a prompt, and an image model turns it into a finished picture.', ['Canvas', 'AI']),
  live('wavault', 'apps', 'WAVault', 'Privacy · crypto in the browser', 'https://wavault.vercel.app/', 'Decrypts and reads WhatsApp .crypt15 backups entirely in the browser with Web Crypto, SQLite/WASM and OPFS. Nothing is uploaded.', ['Web Crypto', 'SQLite/WASM', 'PWA'], { code: 'WAVault' }),
  live('compressor', 'apps', 'Video & Image Compressor', 'Media · in-browser', 'https://shery-compress.vercel.app/', 'Hit a target file size for videos and images without uploading: ffmpeg.wasm, Discord and WhatsApp presets, batch images in a Web Worker.', ['ffmpeg.wasm', 'Web Workers'], { code: 'video-image-compressor' }),
  live('kakoon', 'apps', 'Kakoon CodeLab', 'ESP32 visual programming', 'https://kakoon-code-lab.vercel.app/', 'Block-based visual programming for ESP32 boards, built for kids and beginners to code real hardware from the browser.', ['Next.js', 'ESP32', 'Blocks']),
  live('grid-coding-game', 'apps', 'Grid Coding Game', 'Game · learn to code', 'https://grid-coding-game.vercel.app/', 'A dungeon game that teaches programming: write real JavaScript like right(4), peek(i) and submit(x) to steer a hero through 100 rooms of chests, mimics, levers and locked gates, from first loops up to sorting, searching and graphs.', ['JavaScript', 'Phaser', 'Game'], { repo: gh('GridCodingGame') }),
  live('auto-docx', 'apps', 'Auto Docx Compiler', 'Document automation · PWA', 'https://auto-docx.vercel.app/', 'Fills Word templates from an Excel sheet: drop in .docx templates and a spreadsheet, and it builds one document per row with docxtemplater, then downloads them as a ZIP or PDF. Runs fully in the browser and installs as a PWA.', ['React', 'docxtemplater', 'SheetJS']),
  live('mergemail', 'apps', 'MergeMail', 'Bulk mail tool · Express', 'https://mergemail.vercel.app/', 'One HTML template + one CSV = one personalised mail per row: every {{column}} in the template and subject is filled from that row and sent through your own SMTP login (a Gmail app password works), used for that send only. Preview builds every mail first; load the sample to see the Not Your College winner mails it was made for.', ['Express', 'Nodemailer', 'Vercel'], { repo: gh('MergeMail') }),
  local('resources', 'prod', 'CodersFactory Resources', 'Production · resources.ai.sheryians.com', 'The session resources site for CodersFactory By Sheryians at LNCT: every talk with its speaker, hall and time, and a page of notes and links for each one. This is a static copy of the live site.', ['Next.js', 'Production']),
  live('head-tracking', '3d', 'Head Tracking Window', 'Three.js · off-axis projection', 'https://headtracking-window.vercel.app/', 'Turns the screen into a window: an off-axis camera follows your head (webcam with MediaPipe Face Landmarker, or the mouse) so the sketched room behind the glass, with its TV playing, keeps its place as you move.', ['Three.js', 'MediaPipe'], { repo: gh('HeadTracking') }),
  live('text-from-shader', '3d', 'Particle Text', 'Particles · real physics', 'https://aayushchouhan-projects.vercel.app/p/text-from-shader/index.html', '20,000 points with mass and springs: type any word and they swirl into it, or morph into a torus knot, cube or sphere. Swipe with the mouse, or turn on the webcam and push them with your real hand (MediaPipe hand tracking); they fly off with your speed and spring back.', ['Three.js', 'GLSL', 'MediaPipe'], { repo: gh('TextFromShader') }),
  live('css-cooked', 'apps', 'CSS Cooked', 'Game · learn CSS', 'https://css-cooked.vercel.app/', 'Learn flexbox by guiding fish to their homes, plus pure CSS experiments.', ['CSS', 'Game']),
  live('draw-game', 'apps', 'The Draw Game', 'Image processing', 'https://the-draw-game.vercel.app/', 'Draw a level on paper, take a photo and play it: black lines become walls, red is danger, green is you and blue is the goal. The image is cropped, read colour by colour and turned into a Phaser platformer you can share as a file.', ['Phaser', 'Image processing', 'TypeScript']),
  live('video-party', 'apps', 'Video Party', 'Real-time watch party', 'https://video-party-seven.vercel.app/', 'Rooms with synced play, pause and seek over Server-Sent Events, playing local files without uploading them.', ['Next.js', 'SSE'], { code: 'SyncVideoPlay' }),
  live('random-name', 'apps', 'Random Name Slot', 'Event tool', 'https://random-name-slot.vercel.app/', 'A slot-machine name picker used for Sheryians giveaways and live events.', ['React', 'Tailwind']),
  live('sheryians', 'prod', 'Sheryians Coding School', 'Production · sheryians.com', 'https://sheryians.com/', 'The main Sheryians Coding School site, where I work on production features.', ['Next.js', 'Production']),
  live('nyc', 'prod', 'Not Your College', 'Production · notyourcollege.com', 'https://notyourcollege.com/', 'Not Your College, the Sheryians college programme site I work on in production.', ['Next.js', 'Production'], { noFrame: true }),
  local('limlondon', '3d', 'Lim London clone', 'Creative site recreation', 'A recreation of the Lim London site.', ['React', 'Tailwind']),
  local('svg-camera', '3d', 'SVG Camera Path', 'GSAP · no 3D', 'A camera move along an SVG path on scroll, faking 3D without WebGL.', ['GSAP', 'SVG']),
  { id: 'audiosplitx', cat: 'hw', title: 'AudioSplitX', kind: 'Windows · WASAPI', desc: 'Routes one audio source to several output devices in sync, with low-latency capture, ring buffers and adaptive resampling.', tags: ['C++', 'WASAPI'], view: 'collage', images: ['media/audiosplitx.webp'], code: 'AudioSplitX' },
  { id: 'game-mods', cat: 'sec', title: 'Game mods', kind: 'Reverse engineering · never released', desc: 'PUBG Mobile and Call of Duty: Mobile mods: custom shaders, chams and wallhack. Built to learn, shown only to friends; never public, sold or used in public matches.', tags: ['Android', 'Memory editing', 'Shaders'], view: 'collage', images: ['media/pubg-mod.webp', 'media/codm-chams.webp', 'media/codm-wallhack.webp', 'media/codm-lobby.webp'] },
  ...[
    ['garage', 'Garage', 'A garage scene with custom shaders and post-processing.', ['Post-processing']],
    ['car-visualizer', 'Car Visualizer', 'Look around and recolour a 3D car.', []],
    ['hdri-street-view', 'HDRI Street View', 'An HDRI sphere you can look around like Street View.', []],
    ['particles', 'Particles', 'GPU particles sampled from 3D models; switch between the skull and the dragon and the points morph.', []],
    ['hero-a', 'Sheryians 3D Hero', 'Flip transition of a 3D model for a Sheryians hero page.', ['GSAP']],
    ['bw-color-brush', 'B&W to Colour Brush', 'Paint colour back into a black-and-white image.', ['GLSL']],
    ['liquid-distort', 'Liquid Distortion', 'Images that ripple like liquid under the cursor.', ['GLSL']],
    ['particle-video', 'Particle Video', 'A video turned into a 3D point cloud: every point takes its colour from a video pixel and is pushed out by its brightness. Move the mouse to push the particles aside, drag to orbit.', ['GLSL']],
    ['8bit', 'Tunnel Effect', 'A tunnel effect built from the 8-bit render experiment.', ['GLSL']],
    ['metaball', 'Metaballs', 'Metaballs that merge and split.', ['GLSL']],
    ['cloth-waving', 'Cloth Waving', 'A Verlet cloth simulation with wind, printed with the KODR hero. Fabric material with sheen and a woven normal map; move the mouse over it to push the cloth.', ['Physics']],
    ['text-twist', 'Text Twist', 'Twisting 3D typography.', []],
    ['wrap-position', 'Wrap Position', 'Objects wrapping between layouts on scroll.', ['GSAP']],
    ['ticket', 'Ticket Reimagined', 'A stack of 3D event tickets that fly in, fan out and bend, with animated lights. Loops; click to replay.', ['GSAP']],
    ['not-so-basic-house', 'Not So Basic House', 'A basic low-poly house that turns into a detailed one, with textures, grass and sky, from the button at the bottom right.', []],
  ].map(([id, title, desc, tags]) => local(id, '3d', title, 'Three.js experiment', desc, ['Three.js', ...tags])),

  // npm packages
  pkg('sheryjs-v1', 'Shery.js', 'npm · 12.2k downloads/yr · 314★', 'sheryjs', 'My JavaScript effects library: shader image effects, magnets, mouse followers, gooey sliders and text animations in a few lines. 314 stars and 42 forks on GitHub. Every feature runs live in the Shery.js 2 card.', ['JavaScript', 'GSAP', 'Three.js', 'npm']),
  pkg('react-native-auto', 'react-native-auto', 'npm · 18.4k downloads/yr', 'react-native-auto', 'npx react-native-auto sets up a complete React Native environment on macOS or Windows in one command: JDK, Android SDK, emulator and paths.', ['Node.js', 'CLI', 'React Native', 'npm']),
  pkg('generate-webpack', 'Generate Webpack', 'npm · 5.5k downloads/yr', 'generate-webpack', 'CLI that scaffolds a ready Webpack project, with a Three.js option, so a new experiment starts in seconds.', ['Node.js', 'CLI', 'Webpack', 'npm']),
  pkg('limitless-reign-mcp', 'limitless-reign-mcp', 'npm · 2.1k downloads/yr', 'limitless-reign-mcp', 'Turns any Discord.js bot into an MCP server with 280+ tools, so an AI agent can run a Discord server through it.', ['TypeScript', 'MCP', 'Discord.js', 'npm']),
  pkg('vite-3', 'Vite-3', 'npm · 818 downloads/yr', 'vite-3', 'CLI that scaffolds a Vite + Three.js project with GLSL shader imports set up.', ['Node.js', 'CLI', 'Vite', 'Three.js']),
  pkg('scene-bridge-3d', 'scene-bridge-3d', 'npm · 445 downloads/yr', 'scene-bridge-3d', 'Syncs Three.js objects with DOM elements, so 3D follows your layout as it scrolls and resizes.', ['TypeScript', 'Three.js', 'npm']),
  pkg('stegojs', 'StegoJS', 'npm · 436 downloads/yr', 'stegojs', 'Steganography in JavaScript: hide text inside an image or audio file and read it back, in the browser. Steganography Hub is its web front end.', ['JavaScript', 'Canvas', 'npm']),
  rd('steganography-hub', 'lib', 'Steganography Hub', 'Web front end for StegoJS', 'Steganography-Hub', 'Web front end for StegoJS: hide data inside images and extract it in the browser.', ['JavaScript', 'Canvas']),
  pkg('shader-mouse', 'shader-mouse', 'npm · 308 downloads/yr', 'shader-mouse', 'Mouse UV tracking for Three.js and React Three Fiber shaders: feed the pointer into any material.', ['TypeScript', 'Three.js', 'R3F', 'GLSL']),
  pkg('shader3-npm', 'Shader3', 'npm · 689 downloads/yr', 'shader3', 'My Three.js materials library: extends the built-in materials with custom shader hooks, adds a holographic material and a set of noise functions. The Shader3 Demo card runs it live.', ['TypeScript', 'Three.js', 'GLSL', 'npm']),
  info('avatarify', 'lib', 'Avatarify', 'Library + Express API', 'Avatar generation library (D3 + jsdom, SVG out) with an Express API in front of it. The live form calls the real API: pick a style and a name to get an SVG avatar.', ['JavaScript', 'Express'], { url: gh('avatarify') }),
  rd('mongo-migrate', 'apps', 'MongoMigrate', 'Database tool', 'mongo-migrate', 'Web-based MongoDB migration and backup tool: copy databases and collections between clusters and keep backups.', ['Next.js', 'MongoDB'], { url: 'https://mongo-migrate.vercel.app' }),
  rd('image-optimizer', 'apps', 'Image Optimizer', 'Image tool', 'imageopt-frontend', 'Front end for an ImageKit-style image optimisation service.', ['React 19', 'TypeScript', 'React Query']),

  // Sheryians platform & internal tools
  local('ai-interview', 'ai', 'AI Interview', 'AI screening interviews', 'Self-hosted AI screening interviews for the Sheryians bootcamp: a voice interviewer asks the questions, then the AI scores each answer against a rubric, quoting the evidence. Admins manage candidates, invites and templates. Try it as a guest: add a candidate, open the invite and take the interview; add an AI key in Settings for the follow-ups and scoring.', ['AI', 'Self-hosted'], { slug: 'ai-interview' }),
  info('ai-coder', 'ai', 'AI Coder Agent', 'Browser coding agent', 'Browser-based AI coding agent: it loads a GitHub project into a WebContainer (Node.js in the browser), with a Monaco editor, xterm terminal and live preview. Add your own AI key (Groq and Gemini are free) and the agent reads and edits the files and runs commands. Open any public repo, or download the project as a zip.', ['AI', 'Monaco', 'xterm.js', 'Node.js'], { repo: gh('ai-coder-agent') }),
  info('devtube', 'apps', 'DevTube', 'Video platform', 'Express + Socket.IO + MongoDB video platform with uploads.', ['Express', 'Socket.IO', 'MongoDB']),
  info('devflow', 'apps', 'DevFlow', 'Developer Q&A', 'Next.js developer Q&A platform with auth, discussions, notifications and AI summaries.', ['Next.js', 'MongoDB', 'AI']),
  live('sheryextract', 'apps', 'SheryExtract', 'Media extraction', 'https://sheryextract.vercel.app/', 'Next.js media extraction tool built on ffmpeg: ffmpeg.wasm in the browser and fluent-ffmpeg on the server.', ['Next.js', 'ffmpeg.wasm']),
  info('sheryians-games', 'apps', 'Sheryians Games', 'Games platform', 'Next.js games platform for Sheryians, home of a Phaser tile-map coding game, a CSS game and a drawing game.', ['Next.js', 'Phaser']),
  live('game-hub', 'apps', 'Game Hub', 'Game marketplace', 'https://game-hub-henna-psi.vercel.app/', 'Next.js game marketplace with AI recommendations.', ['Next.js', 'AI'], { repo: gh('game-hub') }),

  // personal R&D
  local('cutroom', 'ai', 'Cutroom', 'AI video editor · demo UI', 'Upload footage and describe the edit: Claude watches it, plans a shot list, writes Remotion scenes where there is no footage, and ffmpeg renders the final cut.', ['Claude', 'Remotion', 'ffmpeg'], { slug: 'cutroom' }),
  info('cinematic-edit', 'ai', 'CinematicEdit', 'Editing toolkit', 'Claude-driven cinematic editing toolkit with fonts, templates and tools.', ['Claude', 'Remotion']),
  local('aws-cost', 'apps', 'AWS Cost', 'Cloud cost panel · demo UI', 'Next.js panel for a whole AWS account: $/hour and $/month per resource, with waste flagged.', ['Next.js', 'AWS SDK'], { slug: 'aws-cost' }),
  local('testhub', 'apps', 'GhostDock', 'Remote browser + app hosting · demo UI', 'A real Chrome on my own EC2 server, streamed to any browser with GPU video and sound, plus a dock that turns a GitHub repo or zip into a running app on its own HTTPS subdomain.', ['Node.js', 'CDP', 'AWS EC2'], { slug: 'ghostdock', url: gh('GhostDock') }),
  info('recallos', 'ai', 'RecallOS', 'AI memory layer', 'Turns natural-language work logs into structured intelligence, analytics and AI-ready context.', ['Next.js', 'MongoDB', 'Redis', 'Playwright']),
  info('discord-attachments', 'apps', 'Discord Attachment Viewer', 'Browser extension', 'Manifest V3 browser extension that upgrades Discord CDN attachments into a proper viewer.', ['Chrome extension', 'MV3']),
  info('vdocipher-drm', 'sec', 'VdoCipher DRM Bypass', 'Reverse engineering · never released', 'Reverse-engineered the VdoCipher DRM video player to record protected streams. Research only: never released, shared or sold.', ['DRM', 'Browser internals']),
  info('deadshot-hacks', 'sec', 'Deadshot.io Hacks', 'Reverse engineering · never released', 'Reverse-engineered the Deadshot.io browser shooter and built a private mod client for it. Built to learn, never public, sold or used against other players.', ['JavaScript', 'Game client']),
  rd('discord-quest-engine', 'apps', 'DiscordQuestEngine', 'Reverse engineering · console script', 'DiscordQuestEngine', 'Reverse-engineered how Discord tracks Quest progress, then auto-completes Quests from the developer console.', ['JavaScript', 'Discord']),
  info('sherycraft', 'apps', 'SheryCraft', 'Minecraft desktop client + platform', 'A Tauri desktop client for Minecraft plus the platform behind it, in one TypeScript monorepo: Next.js site and dashboard, React admin, Node.js backend, Docker server instances on AWS, MongoDB and Redis.', ['TypeScript', 'Next.js', 'Tauri', 'Docker'], { url: gh('Minecraft') }),

  // 3D & creative
  info('iron-fist', '3d', 'Iron Fist', 'Fighting-game engine MVP', 'Deterministic fighting-game engine MVP in Three.js.', ['Three.js', 'Game engine']),
  live('ar-model-card', '3d', 'AR Studio', 'WebAR · image tracking', 'https://aayushchouhan-ar-studio.vercel.app/', 'A WebAR experience builder: upload a target image and an animated GLB, tune scale, position and rotation in a live 3D preview, and the model appears on the printed image through the phone camera (MindAR + React Three Fiber). Manga-styled studio.', ['React', 'Three.js', 'MindAR', 'WebAR'], { photos: ['media/ar-model-card.mp4'] }),

  // hardware
  info('led-sync', 'hw', 'ESP32-S3 LED Sync', 'Ambient light', 'Syncs the onboard RGB LED with your screen colours over Wi-Fi UDP.', ['C++', 'ESP32-S3', 'UDP']),
  info('m5webscreen', 'hw', 'M5WebScreen', 'M5Stack', 'Streams an M5Stack display to any browser.', ['C++', 'ESP32', 'WebSocket']),

  // Android & mobile
  info('truecaller', 'apps', 'Truecaller Clone', 'React Native app', 'Caller-ID app in React Native (Expo) + TypeScript with its own NestJS + PostgreSQL backend. The web build signs in with any number (no SMS on web) and looks numbers up on the live API.', ['React Native', 'Expo', 'TypeScript'], { url: gh('Truecaller') }),
  info('android-apps', 'apps', 'Android apps', 'Freelance work since 2019', 'BusGo (bus app), Learning Platform, Share Book, DeliYummy (food), To-Do, Timer, List and login flows; TChatBot, a Dialogflow chatbot library; and Technodevs, a Flutter app.', ['Java', 'Android', 'Flutter', 'Firebase'], { url: gh('Deliyummy') }),
  rd('td-color', 'apps', 'TD Color Designer', 'Android', 'TD_ColorDesigner', 'RGB colour editor for Android.', ['Java', 'Android'], { fresh: true }),
  rd('coc-prank', 'apps', 'Clash of Clans Prank', 'Android', 'Clash-Of-Clans-Prank', 'Prank app that shows a realistic Clash of Clans ban screen.', ['Java', 'Android']),
  rd('animeflix', 'apps', 'AnimeFlix', 'Android', 'AnimeFlix', 'Anime wallpaper saver.', ['Java', 'Android']),

  // small web builds
  live('red-fabric', 'apps', 'Red Fabric', 'Client site', 'https://red-fabric.vercel.app/', 'Site built for Red Fabric.', ['Next.js']),
  rd('snake-game', 'apps', 'Snake Game', 'Python', 'Snake-Game', 'Snake in Python + Pygame.', ['Python', 'Pygame']),
];

// Filter types, in the order the filter row shows them.
export const types = ['3D', 'Creative', 'Web', 'App', 'Tool', 'Utility', 'Library', 'npm', 'CLI', 'UI Component', 'AI', 'MCP', 'Fun', 'Game', 'Webcam', 'Production', 'Electronics', 'Desktop', 'Mobile', 'Browser extension', 'Discord', 'Reverse Engineering', 'JS / TS', 'Python', 'C++', 'Java', 'Flutter', 'Three.js', 'GLSL', 'Clone', 'Fork', 'Next/React', 'Express', 'Electron', 'React Native'];

// Display order (best first) and the types of each project.
const final = {
  'sheryjs2': ['3D', 'Creative', 'Three.js', 'GLSL', 'Web', 'GSAP', 'Library'],
  'prism-drape': ['3D', 'Creative', 'Three.js', 'GLSL', 'Web', 'UI Component'],
  'effectshow': ['3D', 'Three.js', 'GLSL', 'Fun', 'Web', 'MediaPipe'],
  'esp-screen': ['Electronics', 'C++', 'Desktop', 'ESP32'],
  'macropad': ['Electronics', 'C++', 'App', 'Desktop', 'ESP32', 'Electron', 'Next/React'],
  'text-from-shader': ['3D', 'Creative', 'Three.js', 'GLSL', 'Fun', 'Webcam', 'UI Component', 'Web', 'JS / TS'],
  'grid-coding-game': ['App', 'JS / TS', 'Fun', 'Web', 'Game'],
  'head-tracking': ['3D', 'Creative', 'Three.js', 'Webcam', 'Web', 'JS / TS'],
  'src': ['Production', 'Three.js', '3D', 'Creative', 'GLSL', 'JS / TS', 'Web', 'Next/React'],
  'immersive-g': ['3D', 'Creative', 'Three.js', 'Clone', 'GLSL', 'JS / TS', 'Web', 'GSAP'],
  'animal-futures': ['3D', 'Creative', 'Three.js', 'Clone', 'Web', 'GSAP', 'JS / TS', 'Next/React'],
  'particle-video': ['3D', 'Creative', 'GLSL', 'Three.js', 'UI Component', 'Web', 'JS / TS'],
  'blob-mixer': ['3D', 'Creative', 'GLSL', 'Three.js', 'Clone', 'Web', 'JS / TS'],
  'peachworld': ['3D', 'Creative', 'Three.js', 'Clone', 'Web', 'GSAP', 'JS / TS'],
  'cloth-waving': ['3D', 'Creative', 'Three.js', 'UI Component', 'Fun', 'Web', 'JS / TS'],
  'game-mods': ['Reverse Engineering', 'C++', 'Fun', 'Mobile', 'GLSL', 'Desktop', 'Lua'],
  'hero-a': ['3D', 'Creative', 'Three.js', 'UI Component', 'Web', 'GSAP', 'JS / TS'],
  'the-bride': ['3D', 'Creative', 'Three.js', 'GLSL', 'UI Component', 'Web', 'GSAP', 'JS / TS'],
  'ar-model-card': ['3D', 'Creative', 'Three.js', 'Webcam', 'Web', 'JS / TS'],
  'ticket': ['3D', 'Creative', 'Three.js', 'UI Component', 'Fun', 'Web', 'GSAP', 'JS / TS'],
  'garage': ['3D', 'Creative', 'Three.js', 'GLSL', 'Web'],
  'mrbot': ['Production', 'JS / TS', 'Discord', 'MCP', 'Next/React'],
  'lando': ['Creative', 'Clone', 'Web', 'GSAP', 'Next/React'],
  'shader3': ['GLSL', 'Three.js', '3D', 'Creative', 'Library', 'Web'],
  'ai-coder': ['AI', 'JS / TS', 'Tool', 'Web'],
  'aliens-tattoo': ['Creative', 'Three.js', 'Web', 'Next/React'],
  'devtube': ['App', 'Web', 'Express'],
  'wanderbots': ['AI', 'JS / TS', 'App', 'Fun', 'Web', 'Minecraft', 'Game'],
  'cutroom': ['AI', 'Tool', 'Remotion', 'ffmpeg'],
  'infinite-landing': ['AI', 'Three.js', 'Web', 'GSAP', 'Next/React'],
  'audiosplitx': ['C++', 'Utility', 'Desktop', 'App'],
  'scrollforge': ['3D', 'Creative', 'Web', 'GSAP'],
  'kakoon': ['App', 'Fun', 'Web', 'Tool', 'Electronics', 'Next/React'],
  'judge0-lean': ['Tool', 'Library', 'Fork', 'Web', 'Docker', 'Rust'],
  'limitless-reign': ['AI', 'JS / TS', 'MCP', 'Tool', 'Web', 'Discord', 'Next/React'],
  'autosocial': ['AI', 'Tool', 'Web', 'ffmpeg', 'Social Media', 'Next/React'],
  'creative-lab': ['Creative', 'Web', 'GSAP'],
  'gpu-trail': ['Creative', 'GLSL', 'Three.js', 'UI Component', 'Web'],
  'eink': ['Electronics', 'JS / TS', 'AI', 'ESP32', 'Express'],
  'css-cooked': ['Web', 'Game', 'JS / TS'],
  'ai-interview': ['AI', 'Web'],
  'cyrba': ['AI', 'Web', 'Express', 'Next/React'],
  'draw-game': ['App', 'JS / TS', 'Fun', 'Web', 'Phaser'],
  'sheryians-editor': ['AI', 'Tool', 'Web', 'Remotion', 'ffmpeg', 'Next/React'],
  'id-card-3d': ['3D', 'Creative', 'Three.js', 'UI Component', 'Fun', 'Web', 'Next/React'],
  'devflow': ['App', 'AI', 'Web', 'Next/React'],
  'limlondon': ['Creative', 'Clone', 'Web', 'Next/React'],
  'sheryians': ['Production', 'Web', 'Next/React'],
  'aws-cost': ['Tool', 'Web', 'AWS', 'Next/React'],
  'svg-camera': ['Creative', 'Three.js', 'UI Component', 'Web', 'GSAP'],
  'random-name': ['Utility', 'Fun', 'Web', 'JS / TS', 'Next/React'],
  'wavault': ['Utility', 'Web'],
  'hdri-street-view': ['3D', 'Creative', 'Three.js', 'UI Component', 'Web'],
  'car-visualizer': ['3D', 'Creative', 'Three.js', 'Web'],
  'video-party': ['App', 'Fun', 'Web', 'JS / TS', 'Next/React'],
  'particles': ['3D', 'Creative', 'Three.js', 'UI Component', 'Web'],
  'bw-color-brush': ['Creative', 'GLSL', 'Three.js', 'UI Component', 'Web'],
  'compressor': ['Utility', 'Web', 'ffmpeg'],
  'liquid-distort': ['Creative', 'Three.js', 'GLSL', 'Web'],
  'metaball': ['3D', 'Creative', 'UI Component', 'Three.js', 'GLSL', 'Web'],
  'sketch-to-real': ['AI', 'Web', 'JS / TS', 'Next/React'],
  '8bit': ['3D', 'Creative', 'GLSL', 'Three.js', 'UI Component', 'Web'],
  'text-twist': ['Creative', 'Three.js', 'UI Component', 'Web', '3D'],
  'testhub': ['Tool', 'JS / TS', 'Web', 'AWS'],
  'esp-website': ['Electronics', 'ESP32', 'JS / TS'],
  'wrap-position': ['3D', 'Creative', 'Three.js', 'UI Component', 'Web', 'GSAP'],
  'not-so-basic-house': ['3D', 'Creative', 'Three.js', 'Web'],
  'recallos': ['AI', 'Web', 'Next/React'],
  'avatarify': ['Library', 'JS / TS', 'Express'],
  'steganography-hub': ['Library', 'JS / TS', 'Utility', 'Web'],
  'mongo-migrate': ['Tool', 'Web', 'MongoDB', 'Next/React', 'Express'],
  'resources': ['Production', 'Web', 'Next/React'],
  'sheryians-games': ['App', 'Fun', 'Web', 'Next/React'],
  'sherycraft': ['App', 'Desktop', 'JS / TS', 'Fun', 'Web', 'Tauri', 'Docker', 'Next/React'],
  'mergemail': ['Tool', 'Utility', 'Production', 'Web', 'JS / TS', 'Express'],
  'image-optimizer': ['Utility', 'JS / TS', 'Web', 'Next/React'],
  'game-hub': ['App', 'Fun', 'Web', 'Next/React'],
  'led-sync': ['Electronics', 'C++', 'ESP32'],
  'discord-quest-engine': ['Reverse Engineering', 'Tool', 'JS / TS', 'Discord'],
  'discord-attachments': ['Utility', 'Browser extension'],
  'deadshot-hacks': ['Reverse Engineering', 'Game', 'JS / TS', 'Web'],
  'auto-docx': ['Tool', 'Utility', 'Web', 'JS / TS', 'Next/React'],
  'truecaller': ['App', 'JS / TS', 'Clone', 'Mobile', 'React Native'],
  'sheryextract': ['Utility', 'Web', 'ffmpeg', 'Next/React'],
  'm5webscreen': ['Electronics', 'C++', 'ESP32'],
  'esp-controller': ['Electronics', 'ESP32', 'Next/React'],
  'generate-webpack': ['Library', 'JS / TS', 'Three.js', 'Tool', 'CLI', 'Webpack'],
  'limitless-reign-mcp': ['Library', 'JS / TS', 'MCP', 'AI', 'Tool', 'Discord'],
  'vite-3': ['Library', 'JS / TS', 'Three.js', 'GLSL', 'Tool', 'CLI', 'Vite'],
  'scene-bridge-3d': ['Library', 'JS / TS', 'Three.js', 'Web'],
  'stegojs': ['Library', 'JS / TS', 'Utility'],
  'shader-mouse': ['Library', 'JS / TS', 'Three.js', 'GLSL', 'Web', 'Next/React'],
  'react-native-auto': ['Library', 'JS / TS', 'Tool', 'CLI', 'React Native'],
  'sheryjs-v1': ['Library', 'JS / TS', 'Three.js', 'GLSL', 'GSAP', 'npm'],
  'shader3-npm': ['Library', 'JS / TS', 'Three.js', 'GLSL', 'npm'],
  'coc-prank': ['App', 'Java', 'Mobile', 'Fun'],
  'snake-game': ['App', 'Python', 'Fun'],
  'td-color': ['Utility', 'Java', 'Mobile'],
  'vdocipher-drm': ['Reverse Engineering', 'Tool', 'JS / TS', 'Web'],
  'android-apps': ['App', 'Java', 'Flutter', 'Mobile', 'Firebase'],
};

// public GitHub repo per card: shown as a GITHUB link next to OPEN
const repos = {
  'ar-model-card': 'AR-Model-Card',
  'lando': 'https://github.com/SheryiansResearchClub/Landonorris-Clone',
  'src': 'https://github.com/SheryiansResearchClub/Official_Website',
  'discord-attachments': 'Discord-Attachment-Viewer',
  'cutroom': 'Cutroom',
  'recallos': 'RecallOS',
  'm5webscreen': 'M5WebScreen',
  'led-sync': 'ESP32-S3-LED-Sync',
  'cyrba': 'Can-You-Be-Replaced-By-AI',
  'autosocial': 'AutoSocial',
  'infinite-landing': 'Infinite-Landing-Pages',
  'not-so-basic-house': 'Not-So-Basic-House',
  'garage': 'Garage',
  'scrollforge': 'ScrollForge',
  'ticket': 'Ticket-Reimagined',
  'svg-camera': 'SVG-Camera-Path',
  'cloth-waving': 'Cloth-Waving',
  'gpu-trail': 'GPU-Trail',
  'bw-color-brush': 'BW-to-Colour-Brush',
  'wrap-position': 'Wrap-Position',
  'text-twist': 'Text-Twist',
  '8bit': 'Tunnel-Effect',
  'metaball': 'Metaballs',
  'hdri-street-view': 'HDRI-Street-View',
  'particle-video': 'Particle-Video',
  'particles': 'Particle-Morph',
  'prism-drape': 'Prism-Drape',
  'android-apps': 'Deliyummy',
  'audiosplitx': 'AudioSplitX',
  'blob-mixer': 'BlobNew',
  'car-visualizer': 'Car-Visualizer',
  'coc-prank': 'Clash-Of-Clans-Prank',
  'compressor': 'video-image-compressor',
  'creative-lab': 'The-Creative-Lab',
  'css-cooked': 'CSS-Cooked',
  'discord-quest-engine': 'DiscordQuestEngine',
  'avatarify': 'avatarify',
  'sheryextract': 'sheryextract',
  'the-bride': 'theBride',
  'peachworld': 'peachworld',
  'animal-futures': 'Animal-Futures',
  'aliens-tattoo': 'alienstattoo',
  'draw-game': 'draw-game',
  'testhub': 'GhostDock',
  'random-name': 'Random-Name-Picker',
  'sheryjs2': 'https://github.com/sheryianscodingschool/sheryjs',
  'effectshow': 'EffectShow',
  'eink': 'SmartEInkQuotes',
  'esp-controller': 'esp-controler',
  'esp-screen': 'ESP32-Screen-Mirroring',
  'esp-website': 'ESP32Website',
  'game-hub': 'game-hub',
  'generate-webpack': 'webpack-generator',
  'grid-coding-game': 'GridCodingGame',
  'hero-a': 'Sheryians-3D-Hero',
  'id-card-3d': '3D-ID-Card',
  'image-optimizer': 'imageopt-frontend',
  'immersive-g': 'immersive-g',
  'judge0-lean': 'judge0-lean',
  'shader3-npm': 'shader3',
  'limitless-reign': 'limitless-reign-mcp',
  'limitless-reign-mcp': 'limitless-reign-mcp',
  'limlondon': 'Lim-London-Clone',
  'liquid-distort': 'Liquid-Distortion',
  'macropad': 'MacroPad',
  'mongo-migrate': 'mongo-migrate',
  'react-native-auto': 'react-native-auto',
  'scene-bridge-3d': 'scene-bridge-3d',
  'shader-mouse': 'shader-mouse',
  'shader3': 'shader3',
  'sherycraft': 'Minecraft',
  'sheryjs-v1': 'https://github.com/sheryianscodingschool/sheryjs',
  'sketch-to-real': 'sketch-to-real-ai',
  'snake-game': 'Snake-Game',
  'steganography-hub': 'Steganography-Hub',
  'stegojs': 'stegojs',
  'td-color': 'TD_ColorDesigner',
  'truecaller': 'Truecaller',
  'video-party': 'SyncVideoPlay',
  'vite-3': 'vite3',
  'wanderbots': 'Wanderbots',
  'wavault': 'WAVault',
};
const repoUrl = (r) => (r.startsWith('http') ? r : gh(r));
// Cards that now run a build in the page: id -> [slug, mocked backend?]
const demos = {
  'steganography-hub': ['steganography-hub', 0], 'avatarify': ['avatarify', 0],
  'discord-attachments': ['discord-viewer', 1], 'm5webscreen': ['m5webscreen', 1], 'led-sync': ['led-sync', 1],
  'mongo-migrate': ['mongomigrate', 0], 'image-optimizer': ['image-optimizer', 1], 'devtube': ['devtube', 0],
  'devflow': ['devflow', 0], 'recallos': ['recallos', 0], 'discord-quest-engine': ['quest-engine', 1],
  'sherycraft': ['sherycraft', 1], 'truecaller': ['truecaller', 0], 'autosocial': ['autosocial', 1],
};
const videos = {
  'cinematic-edit': { src: 'media/cinematicedit.mp4' },
  'iron-fist': { src: 'media/ironfist.mp4', shot: 'media/ironfist.webp' },
  'deadshot-hacks': { src: 'media/deadshot-hacks.mp4' },
};
for (const p of defs) {
  const d = demos[p.id], v = videos[p.id];
  if (d) Object.assign(p, { view: 'local', slug: d[0] }, d[1] ? { kind: p.kind + ' \u00b7 demo UI' } : {});
  if (v) Object.assign(p, { view: 'video' }, v);
}
// Own Vercel deploys, and the effects now hosted on the UI components site
const deployed = {
  'scrollforge': 'https://aayushchouhan-scrollforge.vercel.app', 'garage': 'https://aayushchouhan-garage.vercel.app',
  'not-so-basic-house': 'https://aayushchouhan-not-so-basic-house.vercel.app', 'animal-futures': 'https://aayushchouhan-animal-futures.vercel.app',
  'creative-lab': 'https://aayushchouhan-creative-lab.vercel.app', 'limlondon': 'https://aayushchouhan-limlondon.vercel.app',
  'car-visualizer': 'https://aayushchouhan-car-visualizer.vercel.app', 'id-card-3d': 'https://3d-id-card.vercel.app/',
};
const refreshed = {
  particles: { title: 'Particle Morph', desc: 'A skull and a dragon sampled into point clouds, 30,000 and 50,000 particles shaded red to orange by depth. Switching shapes warps one cloud away as the other gathers in.' },
  'particle-video': { desc: 'Any video as a 3D point cloud. Upload your own and tune density, point size, depth, swirl, colour mode and glow live in the Tweakpane panel.' },
  'hdri-street-view': { desc: 'Walk between HDRI panoramas street-view style: drag to look, scroll to zoom, W/S or the arrows to step, with a push-in crossfade between spots.' },
};
for (const p of defs) {
  if (deployed[p.id]) Object.assign(p, { view: 'live', url: deployed[p.id] });
  Object.assign(p, refreshed[p.id]);
}
// Nothing runs from this site: effects and demo builds live on the Project Collection site, videos on ImageKit.
const COLLECTION = 'https://aayushchouhan-projects.vercel.app/p/';
const MEDIA_CDN = 'https://ik.imagekit.io/technoaayush/portfolio/';
const hosted = {
  'prism-drape': 'prism-drape', 'cloth-waving': 'cloth-waving', 'particle-video': 'particle-video', 'text-from-shader': 'text-from-shader', ticket: 'ticket-reimagined',
  'hero-a': 'sheryians-3d-hero', 'gpu-trail': 'gpu-trail', 'svg-camera': 'svg-camera-path', 'hdri-street-view': 'hdri-street-view',
  particles: 'particle-morph', 'bw-color-brush': 'bw-to-colour-brush', 'liquid-distort': 'liquid-distortion', metaball: 'metaballs',
  '8bit': 'tunnel-effect', 'text-twist': 'text-twist', 'wrap-position': 'wrap-position',
  sheryjs2: 'sheryjs2', macropad: 'macropad-app', testhub: 'ghostdock',
  wanderbots: 'wanderbots', cutroom: 'cutroom', 'infinite-landing': 'infinite-landing', eink: 'eink',
  'ai-interview': 'ai-interview', cyrba: 'cyrba', 'aws-cost': 'aws-cost',
  avatarify: 'avatarify', 'steganography-hub': 'steganography-hub', sherycraft: 'sherycraft', 'led-sync': 'led-sync',
  'discord-attachments': 'discord-viewer', 'image-optimizer': 'image-optimizer', 'discord-quest-engine': 'quest-engine',
  m5webscreen: 'm5webscreen', truecaller: 'truecaller', resources: 'resources', autosocial: 'autosocial',
};
// The full apps, deployed with their keyless fallbacks (free Render instances wake in ~1 min).
const apps = {
  // its own deploy: a WebContainer page must be cross-origin isolated, so it cannot run in the showcase iframe
  'ai-coder': 'https://aayushchouhan-ai-coder.vercel.app',
  'mongo-migrate': 'https://mongo-migrate.vercel.app',
  devtube: 'https://devtube-dtzq.onrender.com',
  devflow: 'https://aayushchouhan-devflow.vercel.app',
  recallos: 'https://recallos-yx26.onrender.com',
  cyrba: 'https://can-you-be-replaced-by-ai.onrender.com',
  'ai-interview': 'https://ai-interview-w38k.onrender.com/admin/login',
  avatarify: 'https://avatarify.onrender.com',
  'sheryians-games': 'https://games-sheryians.vercel.app',
};
// Cards whose app changed after the ImageKit previews were made: they use the newer public/shots image.
const fresh = new Set(['ai-coder', 'eink', 'ai-interview', 'devtube', 'devflow', 'recallos', 'particles', 'particle-video', 'hdri-street-view', 'scrollforge', 'grid-coding-game', 'auto-docx', 'mergemail', 'resources', 'head-tracking', 'text-from-shader', 'ar-model-card', 'deadshot-hacks']);
// Cards with a short muted loop in public/shots/<id>.mp4 (poster: shots/<id>.webp)
const anim = new Set(['text-from-shader', 'td-color', 'ar-model-card', 'devflow', 'devtube', 'recallos', 'sheryians-games', 'deadshot-hacks', 'animal-futures', 'id-card-3d', 'draw-game', 'ai-interview', 'particle-video', 'particles', 'hero-a', 'scrollforge', 'limitless-reign', 'esp-screen', 'head-tracking', 'grid-coding-game', 'ai-coder', 'hdri-street-view']);
const toCdn = (v) => (typeof v === 'string' && /^media\/.+\.mp4$/.test(v) ? MEDIA_CDN + v : Array.isArray(v) ? v.map(toCdn) : v);
for (const p of defs) {
  if (hosted[p.id]) Object.assign(p, { view: 'live', url: COLLECTION + hosted[p.id] + '/index.html' });
  if (apps[p.id]) Object.assign(p, { view: 'live', url: apps[p.id] });
  if (fresh.has(p.id)) p.fresh = true;
  if (anim.has(p.id)) p.anim = true;
  for (const k of ['src', 'images', 'videos', 'photos']) if (p[k]) p[k] = toCdn(p[k]);
}
const byId = Object.fromEntries(defs.map((p) => [p.id, p]));
export const projects = Object.entries(final).map(([id, t]) => ({ ...byId[id], types: t, repo: repos[id] ? repoUrl(repos[id]) : byId[id].repo }));
export const all = defs; // every defined project, including ones not shown (for EDIT mode restore)
