// The stylesheet. The page is a stack of clearly separate, full-width sections ("bands",
// every other one tinted), under a floating pill-shaped menu. Each section has its own
// layout: a centered hero, a bento grid, tabs, three cards with picture tops, pill clouds and
// medallions, and a banner. Headlines are serif; small labels and the console are mono.
//
// The palette is three colors, given as "r,g,b" so they can be used at any opacity: --v violet
// (links, labels), --g gold (dates, markers) and --c coral (the featured job and "current"
// markers). background.js repeats the same three.

export const css = `
:root{
  --bg:#0b0a14; --panel2:#1a182a; --line:#2b2842;
  --text:#ece9f5; --muted:#958fae; --soft:#cdc8de; --ink:#160f22;
  --v:169,149,255; --g:255,196,107; --c:255,143,163;
  --main:rgb(var(--v)); --main-dim:rgba(var(--v),.12); --main-line:rgba(var(--v),.4);
  --accent:rgb(var(--g)); --hi:rgb(var(--c));
  --grad:linear-gradient(120deg,rgb(var(--v)),rgb(var(--c)) 55%,rgb(var(--g)));
  --wash:linear-gradient(150deg,rgba(var(--v),.26),rgba(var(--c),.13) 58%,rgba(var(--g),.10));
  --tile:rgba(21,19,36,.74); --tile-line:rgba(255,255,255,.08); --tint:rgba(15,13,27,.62);
  --warn:#ff9f7a;
  --serif:"Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,serif;
  --mono:ui-monospace,"SF Mono","Cascadia Code","JetBrains Mono",Menlo,Consolas,"Liberation Mono",monospace;
  --sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%; scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{
  margin:0; background-color:var(--bg); color:var(--text);
  font-family:var(--sans); font-size:16px; line-height:1.65; overflow-x:hidden;
  background-image:radial-gradient(circle,rgba(var(--v),.14) 1px,transparent 1.6px);
  background-size:28px 28px;
}
a{color:inherit; text-decoration:none}
button{font:inherit; color:inherit}
h1,h2,h3{font-family:var(--serif); font-weight:500; margin:0}
:focus-visible{outline:2px solid var(--main); outline-offset:3px; border-radius:6px}
::selection{background:var(--main); color:var(--ink)}
[hidden]{display:none !important}
.ico{display:inline-flex; font-size:1.05em; line-height:0}
.label{font-family:var(--mono); font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted)}

/* background: a dot matrix (on body), three slowly drifting color glows, and the flowing
   chart lines drawn by background.js on the canvas */
.aurora{position:fixed; top:0; left:0; width:100%; height:100%; max-height:1400px; pointer-events:none; z-index:0; overflow:hidden}
.aurora i{position:absolute; border-radius:50%; will-change:transform}
.aurora i:nth-child(1){width:70vw; height:70vw; min-width:520px; min-height:520px; left:-22vw; top:-26vw;
  background:radial-gradient(closest-side,rgba(var(--v),.30),transparent); animation:drift-a 24s ease-in-out infinite alternate}
.aurora i:nth-child(2){width:60vw; height:60vw; min-width:460px; min-height:460px; right:-20vw; top:8%;
  background:radial-gradient(closest-side,rgba(var(--c),.20),transparent); animation:drift-b 30s ease-in-out infinite alternate}
.aurora i:nth-child(3){width:64vw; height:64vw; min-width:480px; min-height:480px; left:22%; bottom:-34vw;
  background:radial-gradient(closest-side,rgba(var(--g),.14),transparent); animation:drift-c 36s ease-in-out infinite alternate}
@keyframes drift-a{to{transform:translate(18%,14%) scale(1.12)}}
@keyframes drift-b{to{transform:translate(-16%,18%) scale(.9)}}
@keyframes drift-c{to{transform:translate(-14%,-16%) scale(1.15)}}
canvas.waves{position:fixed; top:0; left:0; width:100%; pointer-events:none; z-index:0; opacity:.85}

.page{position:relative; z-index:1}
.wrap{max-width:1120px; margin:0 auto; padding:0 24px}

/* shared pieces */
.btn{display:inline-flex; align-items:center; gap:8px; padding:13px 26px; border-radius:999px; font-weight:600; font-size:15px;
  border:1px solid var(--tile-line); background:rgba(255,255,255,.04); color:var(--text); cursor:pointer;
  transition:transform .2s,box-shadow .2s,border-color .2s}
.btn:hover{transform:translateY(-2px); border-color:var(--main-line)}
.btn.solid{background:var(--grad); color:var(--ink); border-color:transparent; font-weight:700}
.btn.solid:hover{box-shadow:0 14px 32px -14px rgba(var(--c),.9)}
.tile{border-radius:24px; padding:26px; background:var(--tile); border:1px solid var(--tile-line)}
.tile.wash{background:var(--wash),var(--tile)}
.points{list-style:none; margin:20px 0 0; padding:0; display:grid; gap:11px}
.points li{position:relative; padding-left:26px; color:var(--soft); font-size:15.5px}
.points li::before{content:""; position:absolute; left:0; top:.82em; width:14px; height:1px; background:var(--accent)}
.pills{display:flex; flex-wrap:wrap; gap:8px; margin-top:20px}
.pill{font-size:13px; line-height:1.4; padding:5px 13px; border-radius:999px; background:var(--main-dim); color:var(--main)}

/* menu: a floating pill that stays at the top */
.dock{position:sticky; top:12px; z-index:30; display:flex; justify-content:center; margin-top:12px; padding:0 12px; pointer-events:none}
.dock-in{pointer-events:auto; display:flex; align-items:center; gap:2px; max-width:100%; overflow-x:auto; scrollbar-width:none;
  padding:5px; border-radius:999px; background:rgba(18,16,32,.8); border:1px solid var(--tile-line);
  -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); box-shadow:0 14px 40px -18px rgba(0,0,0,.85)}
.dock-in::-webkit-scrollbar{display:none}
.dock a{flex:none; padding:8px 14px; border-radius:999px; font-size:13.5px; color:var(--muted); white-space:nowrap; transition:color .2s,background .2s}
.dock a:hover{color:var(--text)}
.dock a.on{color:var(--text); background:rgba(var(--v),.24)}
.dock a.mark,.dock a.mark:hover{font-family:var(--serif); font-style:italic; font-size:16px; padding:5px 13px; margin-right:4px;
  color:var(--ink); background:var(--grad)}

/* hero: centered */
.hero{text-align:center; padding:54px 0 80px}
.avatar{display:block; width:132px; height:132px; margin:0 auto 24px; border-radius:50%; padding:4px;
  background:conic-gradient(from 210deg,rgb(var(--v)),rgb(var(--c)),rgb(var(--g)),rgb(var(--v)));
  box-shadow:0 22px 60px -24px rgba(var(--v),.9)}
.avatar-in{position:relative; display:grid; place-items:center; width:100%; height:100%; border-radius:50%; overflow:hidden;
  background:var(--panel2); font-family:var(--serif); font-size:44px; letter-spacing:.02em}
.avatar-in img{position:absolute; display:block; max-width:none; height:auto}
.now{display:inline-flex; align-items:center; gap:10px; padding:7px 16px 7px 13px; border-radius:999px; font-size:14px; line-height:1.35;
  border:1px solid rgba(var(--c),.45); background:rgba(var(--c),.10); transition:background .2s}
.now:hover{background:rgba(var(--c),.18)}
.now b{color:var(--hi); font-weight:700}
.now-dot{flex:none; width:8px; height:8px; border-radius:50%; background:var(--hi); box-shadow:0 0 0 0 rgba(var(--c),.6); animation:pulse 2s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 8px rgba(var(--c),0)}100%{box-shadow:0 0 0 0 rgba(var(--c),0)}}
.name{font-size:clamp(54px,11vw,124px); line-height:.98; letter-spacing:-.03em; margin:22px 0 20px}
.name em,.cta-panel .big em,.figure b{font-style:italic; padding-right:.08em;
  background:var(--grad); -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent}
.tagline{font-family:var(--serif); font-size:clamp(20px,2.8vw,28px); line-height:1.35; color:var(--soft);
  max-width:24em; margin:0 auto 20px; text-wrap:balance}
.tagline em{color:var(--accent)}
.roles{display:flex; flex-wrap:wrap; justify-content:center; gap:4px 12px; margin:0 0 32px; padding:0; list-style:none;
  font-family:var(--mono); font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted)}
.roles li + li::before{content:"/"; margin-right:12px; color:var(--main)}
.cta{display:flex; flex-wrap:wrap; justify-content:center; gap:12px}
/* the key numbers, shown as the result of a query */
.result{margin-top:60px; padding:0; overflow:hidden; text-align:left}
.boot{padding:12px 22px; border-bottom:1px solid var(--tile-line); font-family:var(--mono); font-size:12.5px; color:var(--muted); min-height:3.3em}
.boot .ok{color:var(--accent)}
.figures{display:grid; grid-template-columns:repeat(4,minmax(0,1fr))}
.figure{padding:26px 22px}
.figure + .figure{border-left:1px solid var(--tile-line)}
.figure b{display:inline-block; font-family:var(--serif); font-weight:500; font-style:normal; font-size:clamp(34px,4.6vw,56px); line-height:1;
  letter-spacing:-.02em; font-variant-numeric:tabular-nums}
.figure span{display:block; margin-top:10px; font-size:13px; line-height:1.4; color:var(--muted)}

/* sections: full-width bands, every other one tinted */
.band{padding:88px 0}
.band.tint{background:var(--tint); border-top:1px solid var(--line); border-bottom:1px solid var(--line)}
.head{text-align:center; margin-bottom:46px}
.eyebrow{display:block; font-family:var(--mono); font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:var(--accent); margin-bottom:12px}
h2{font-size:clamp(34px,5.4vw,58px); line-height:1.08; letter-spacing:-.02em}
.head::after{content:""; display:block; width:64px; height:3px; border-radius:3px; margin:20px auto 0; background:var(--grad)}
.sub{text-align:center; font-family:var(--mono); font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:var(--accent); margin:64px 0 28px}

/* about: a bento grid */
.bento{display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:16px}
.bio{grid-column:span 4; grid-row:span 2; display:flex; flex-direction:column; padding:32px}
.bio p{margin:0 0 16px; color:var(--soft)}
.bio p:first-child{font-family:var(--serif); font-size:clamp(20px,2.3vw,25px); line-height:1.45; color:var(--text)}
.where{display:inline-flex; align-items:center; gap:7px; margin-top:auto; padding-top:10px; font-family:var(--mono); font-size:13px; color:var(--muted)}
.where .ico{color:var(--main)}
.edu,.langs{grid-column:span 2}
.club{grid-column:span 3}
.tile h3{font-size:23px; line-height:1.22; margin:10px 0 8px}
.tile .muted{color:var(--soft); font-size:14.5px; line-height:1.5}
.tile small{display:block; margin-top:6px; font-family:var(--mono); font-size:12px; color:var(--muted)}
.edu .pills{margin-top:16px}
.edu .pill{background:rgba(255,255,255,.1); color:var(--text)}
.edu .pill.gold{color:var(--accent)}
.courses{margin:14px 0 0; padding-left:18px; font-size:14px; color:var(--soft)}
.words{margin-top:10px; font-family:var(--serif); font-size:24px; line-height:1.35}
.words span + span::before{content:"·"; margin:0 .45em; color:var(--main)}

/* experience: pick a role on the left, read it on the right */
.xp{display:grid; grid-template-columns:300px minmax(0,1fr); gap:20px; align-items:start}
.xp-tabs{display:grid; gap:10px}
.xp-tab{position:relative; display:grid; gap:3px; width:100%; text-align:left; padding:16px 18px 16px 22px; border-radius:18px; cursor:pointer;
  border:1px solid transparent; background:transparent; color:var(--muted); transition:background .2s,border-color .2s,color .2s}
.xp-tab::before{content:""; position:absolute; left:8px; top:18px; bottom:18px; width:3px; border-radius:3px; background:var(--line); transition:background .2s}
.xp-tab b{font-family:var(--serif); font-weight:500; font-size:21px; line-height:1.2; color:var(--soft)}
.xp-tab span{font-size:13.5px; line-height:1.4}
.xp-tab small{font-family:var(--mono); font-size:11.5px}
.xp-tab:hover{background:rgba(255,255,255,.03)}
.xp-tab[aria-selected="true"]{background:var(--tile); border-color:var(--tile-line); color:var(--soft)}
.xp-tab[aria-selected="true"] b{color:var(--text)}
.xp-tab[aria-selected="true"]::before{background:var(--grad)}
.xp-tab[aria-selected="true"] small{color:var(--accent)}
.xp-panels{display:grid; gap:16px; min-width:0}
.xp-panel{padding:32px}
.xp-panel.featured{background:var(--wash),var(--tile)}
.xp-head{display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px 24px}
.xp-head h3{font-size:clamp(24px,3.2vw,34px); line-height:1.15; letter-spacing:-.01em; margin:0}
.xp-org{margin-top:8px; color:var(--muted); font-size:15px}
.xp-org b{color:var(--main); font-weight:600}
.xp-panel.featured .xp-org b{color:var(--hi)}
.xp-when{display:grid; gap:8px; justify-items:end; font-family:var(--mono); font-size:12.5px; color:var(--accent); white-space:nowrap}
.chip-now{display:inline-flex; align-items:center; gap:7px; padding:3px 11px; border-radius:999px; font-size:11.5px;
  color:var(--hi); background:rgba(var(--c),.12); border:1px solid rgba(var(--c),.45)}
.chip-now::before{content:""; width:6px; height:6px; border-radius:50%; background:var(--hi)}

/* projects: three cards, each with a picture top */
.pgrid{display:grid; grid-template-columns:repeat(auto-fit,minmax(290px,1fr)); gap:20px}
.pcard{display:flex; flex-direction:column; padding:0; overflow:hidden; transition:transform .25s,border-color .25s}
.pcard:hover{transform:translateY(-4px); border-color:var(--main-line)}
.pviz{display:flex; flex-direction:column; justify-content:space-between; gap:22px; min-height:176px; padding:20px 24px 22px;
  border-bottom:1px solid var(--tile-line); background:var(--wash)}
.pcard:nth-child(3n+2) .pviz{background:linear-gradient(210deg,rgba(var(--c),.24),rgba(var(--v),.14) 60%,rgba(var(--g),.08))}
.pcard:nth-child(3n) .pviz{background:linear-gradient(150deg,rgba(var(--g),.18),rgba(var(--c),.13) 50%,rgba(var(--v),.22))}
.pkind{display:flex; justify-content:space-between; gap:10px; font-family:var(--mono); font-size:11.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--soft)}
.pkind span:first-child{color:var(--text)}
.figs{display:flex; gap:28px}
.fig b{display:block; font-family:var(--serif); font-weight:500; font-size:50px; line-height:1}
.fig span{display:block; margin-top:7px; font-size:12.5px; line-height:1.35; color:var(--soft); max-width:10em}
.flow{display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 10px; font-family:var(--serif); font-style:italic; font-size:24px; line-height:1.3}
.flow em{font-style:normal; font-family:var(--mono); font-size:14px; color:var(--accent)}
.facets{margin-top:6px; font-family:var(--serif); font-size:19px; line-height:1.45}
.facets span + span::before{content:"/"; margin:0 8px; color:var(--accent)}
.pbody{display:flex; flex-direction:column; flex:1; padding:24px}
.pbody h3{font-size:24px; line-height:1.2; margin:0}
.pbody .points{margin-top:16px}
.pbody .points li{font-size:15px}
.pbody .pills{margin-top:auto; padding-top:22px}

/* skills: clouds of pills, then a row of medallions */
.sgroups{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:40px 44px}
.sgroup{text-align:center}
.sgroup h3{font-family:var(--mono); font-weight:400; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted)}
.sgroup .pills{justify-content:center; gap:10px; margin-top:16px}
.sgroup .pill{font-size:15.5px; padding:9px 19px; color:var(--text); background:rgba(255,255,255,.045); border:1px solid var(--tile-line);
  transition:transform .2s,border-color .2s,color .2s}
.sgroup .pill:hover{transform:translateY(-2px); border-color:rgba(var(--g),.5); color:var(--accent)}
.medals{display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:30px 18px; text-align:center}
.disc{display:grid; place-items:center; width:72px; height:72px; margin:0 auto 14px; border-radius:50%; padding:2px; background:var(--grad)}
.disc span{display:grid; place-items:center; width:100%; height:100%; border-radius:50%; background:#141224; color:var(--accent); font-size:30px}
.medal b{display:block; font-family:var(--serif); font-weight:500; font-size:18.5px; line-height:1.25}
.medal small{display:block; margin-top:6px; font-family:var(--mono); font-size:11.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--main)}
.medal.wip .disc{background:none; border:2px dashed var(--warn)}
.medal.wip .disc span{color:var(--warn)}
.medal em{display:block; margin-top:6px; font-style:normal; font-family:var(--mono); font-size:11.5px; color:var(--warn)}

/* recommendations */
.quotes{display:grid; gap:20px; max-width:860px; margin:0 auto}
.quote{margin:0; padding:34px}
.quote blockquote{margin:0 0 20px; font-family:var(--serif); font-style:italic; font-size:clamp(19px,2.2vw,24px); line-height:1.55; white-space:pre-line}
.quote figcaption{display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; font-size:14px}
.quote figcaption > span{color:var(--muted)}
.quote figcaption a{color:var(--main)}
.quote.pending{border-style:dashed; border-color:var(--warn)}
.rec-hint{margin:0 0 14px; color:var(--muted); font-size:14.5px}

/* query console */
.term{max-width:920px; margin:0 auto; border:1px solid var(--tile-line); border-radius:24px; overflow:hidden; background:rgba(9,8,18,.86)}
.term-bar{display:flex; align-items:center; gap:14px; padding:0 20px; border-bottom:1px solid var(--line); font-family:var(--mono); font-size:12px}
.term-tab{padding:13px 2px 11px; color:var(--text); border-bottom:2px solid var(--accent); margin-bottom:-1px}
.term-title{margin-left:auto; color:var(--muted)}
.term-body{padding:18px 20px; font-family:var(--mono); font-size:13.5px; line-height:1.7; cursor:text}
.term-out{position:relative; max-height:min(440px,70vh); overflow-y:auto; overflow-wrap:anywhere; padding-right:6px;
  scrollbar-width:thin; scrollbar-color:var(--line) transparent}
.t-run{display:grid; gap:10px; padding-bottom:4px}
.t-run + .t-run{margin-top:18px; padding-top:18px; border-top:1px dashed var(--line)}
.t-cmd{color:var(--text)}
.t-prompt{color:var(--accent); white-space:nowrap}
.t-line{max-width:76ch}
.t-name{color:var(--accent); font-weight:700; font-size:15px}
.t-dim{color:var(--muted)}
.t-warn{color:var(--warn)}
.t-org{color:var(--hi)}
.t-hint{color:var(--muted); font-size:12.5px}
.t-hint::before{content:"-- "; color:var(--main)}
.t-para{margin:0; max-width:70ch; color:var(--soft)}
.t-rows{display:grid; grid-template-columns:max-content minmax(0,1fr); gap:10px 22px; margin:0}
.t-rows dt{color:var(--main)}
.t-rows dd{margin:0; color:var(--soft)}
.t-rows a{color:var(--accent); text-decoration:underline}
.t-checks{list-style:none; margin:0; padding:0; display:grid; gap:8px}
.t-checks li{position:relative; padding-left:24px; color:var(--soft)}
.t-checks li::before{content:"✓"; position:absolute; left:0; color:var(--accent)}
.t-checks li.t-wip::before{content:"◌"; color:var(--warn)}
.t-entry{border-left:2px solid var(--main)}
.t-entry[open]{border-left-color:var(--accent)}
.t-entry summary{position:relative; display:grid; gap:4px; padding:6px 12px 7px 32px; cursor:pointer; list-style:none}
.t-entry summary::-webkit-details-marker{display:none}
.t-entry summary::before{content:"▸"; position:absolute; left:12px; top:6px; color:var(--main); transition:transform .15s}
.t-entry[open] summary::before{transform:rotate(90deg); color:var(--accent)}
.t-entry summary:hover{background:var(--main-dim)}
.t-title{color:var(--text); font-weight:700}
.t-entry[open] .t-title{color:var(--accent)}
.t-meta{color:var(--muted); font-size:12.5px}
.t-tags{color:var(--main); font-size:11.5px}
.t-tags i{font-style:normal}
.t-tags i + i::before{content:" · "; color:var(--muted)}
.t-entry ul{list-style:none; margin:0; padding:10px 14px 10px 32px; display:grid; gap:10px}
.t-entry li{position:relative; padding-left:22px; color:var(--soft); max-width:72ch; line-height:1.6}
.t-entry li::before{content:""; position:absolute; left:0; top:.85em; width:12px; height:1px; background:var(--accent)}
.term-row{display:flex; align-items:center; gap:8px; margin-top:14px; padding-top:12px; border-top:1px solid var(--line)}
.term-in{flex:1; min-width:0; background:transparent; border:0; outline:0; color:var(--text); font-family:var(--mono); font-size:16px; caret-color:var(--accent); padding:4px 0}
.term-in::placeholder{color:#5a5475}
.term-chips{display:flex; flex-wrap:wrap; gap:8px; padding:14px 20px 18px; border-top:1px solid var(--line)}
.term-chips button{font-family:var(--mono); font-size:12.5px; padding:6px 14px; border-radius:999px; border:1px solid var(--tile-line);
  background:rgba(255,255,255,.04); color:var(--soft); cursor:pointer; transition:color .2s,border-color .2s}
.term-chips button:hover{color:var(--accent); border-color:rgba(var(--g),.5)}

/* contact: one big banner */
.cta-panel{border-radius:36px; padding:64px 28px; text-align:center; background:var(--wash),var(--tile); border:1px solid rgba(255,255,255,.12);
  box-shadow:0 40px 90px -50px rgba(var(--v),.9)}
.cta-panel .big{font-family:var(--serif); font-size:clamp(44px,8vw,96px); line-height:1; letter-spacing:-.03em; margin:0 0 18px}
.contact-note{color:var(--soft); max-width:32em; margin:0 auto 28px; font-size:17px}
.mail{display:inline-block; font-family:var(--serif); font-size:clamp(20px,3.4vw,36px); line-height:1.2; overflow-wrap:anywhere;
  padding-bottom:4px; border-bottom:1px solid var(--main-line); transition:color .2s,border-color .2s}
.mail:hover{color:var(--accent); border-color:var(--accent)}
.cta-panel .cta{margin-top:34px}
footer{padding:26px 0 40px; text-align:center; font-family:var(--mono); font-size:12px; color:var(--muted)}

/* scroll reveal */
.reveal{opacity:0; transform:translateY(18px); transition:opacity .6s ease,transform .6s ease}
.reveal.in,.static .reveal{opacity:1; transform:none}
.pcard.reveal.in:hover{transform:translateY(-4px)}
.static .now-dot,.static .aurora i{animation:none}

@media (max-width:900px){
  .band{padding:68px 0}
  .bento{grid-template-columns:minmax(0,1fr)}
  .bio,.edu,.langs,.club{grid-column:auto; grid-row:auto}
  .xp{grid-template-columns:minmax(0,1fr); gap:14px}
  .xp-tabs{display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; margin:0 -24px; padding:0 24px 4px}
  .xp-tabs::-webkit-scrollbar{display:none}
  .xp-tab{flex:none; width:auto; max-width:240px; padding:12px 16px 12px 22px; border-color:var(--tile-line)}
  .xp-tab span{display:none}
  .xp-tab::before{top:14px; bottom:14px}
  .xp-when{justify-items:start}
  .sgroups{grid-template-columns:minmax(0,1fr); gap:32px}
}
@media (max-width:640px){
  .wrap{padding:0 18px}
  .hero{padding:40px 0 60px}
  .avatar{width:112px; height:112px}
  .avatar-in{font-size:38px}
  .cta .btn{flex:1 1 auto; justify-content:center}
  .result{margin-top:44px}
  .boot{padding:12px 16px}
  .figures{grid-template-columns:repeat(2,minmax(0,1fr))}
  .figure{padding:20px 16px}
  .figure + .figure{border-left:0}
  .figure:nth-child(even){border-left:1px solid var(--tile-line)}
  .figure:nth-child(n+3){border-top:1px solid var(--tile-line)}
  .head{margin-bottom:34px}
  .tile{padding:22px; border-radius:20px}
  .bio,.xp-panel,.quote{padding:24px}
  .pcard,.result{padding:0}
  .xp-tabs{margin:0 -18px; padding:0 18px 4px}
  .sgroup .pill{font-size:14.5px; padding:8px 16px}
  .medals{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cta-panel{border-radius:26px; padding:46px 20px}
  .t-host{display:none}
  .term-body{padding:14px}
  .term-bar{padding:0 14px}
  .term-chips{padding:12px 14px 14px}
  .term-chips button{padding:8px 14px; font-size:13px}
  .t-rows{grid-template-columns:minmax(0,1fr); gap:2px}
  .t-rows dd{margin-bottom:10px}
}

@media print{
  :root{--bg:#fff; --panel2:#f5f4f9; --line:#d9d6e3; --text:#15121f; --muted:#555068; --soft:#262233; --ink:#fff;
    --v:91,63,196; --g:138,90,0; --c:176,42,74; --warn:#a5401f;
    --tile:#fff; --tile-line:#d9d6e3; --tint:#fff; --wash:linear-gradient(#f6f4fb,#f6f4fb)}
  body{background:#fff; font-size:13px}
  canvas.waves,.aurora,.dock,.cta,.now-dot,#terminal{display:none !important}
  .reveal{opacity:1 !important; transform:none !important}
  .hero{padding:10px 0 26px}
  .avatar{width:84px; height:84px; margin-bottom:14px; box-shadow:none}
  .avatar-in{font-size:28px}
  .name{font-size:54px; margin:14px 0 10px}
  .name em,.cta-panel .big em,.figure b{background:none; color:var(--main); -webkit-text-fill-color:currentColor}
  .result{margin-top:24px}
  .band{padding:22px 0}
  .band.tint{border:0}
  .head{margin-bottom:20px}
  h2{font-size:30px}
  .sub{margin:28px 0 16px}
  .disc span{background:#fff}
  .cta-panel{padding:30px 20px; box-shadow:none; border-color:var(--line)}
  .cta-panel .big{font-size:44px}
  .quote.pending{display:none !important}
  .tile,.xp-panel,.pcard,.medal,.sgroup,.head{break-inside:avoid}
  .head{break-after:avoid}
}
`;
