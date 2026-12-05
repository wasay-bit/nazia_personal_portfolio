import { css } from "./styles.js";
import * as data from "./content.js";
import { h, icon, link } from "./dom.js";
import { mountTerminal } from "./terminal.js";

const { profile, stats, education, experience, projects, skills, certifications, learning, recommendations } = data;

// The browser-tab icon, drawn as SVG so no image file is needed.
const FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a995ff"/><stop offset=".55" stop-color="#ff8fa3"/><stop offset="1" stop-color="#ffc46b"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#0b0a14"/><text x="32" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-style="italic" fill="url(#g)">N</text></svg>';

// Each section: its id, its name in the menu, the small line above its heading, its heading.
const SECTIONS = [
  ["about", "About", "Who I Am", "About"],
  ["experience", "Experience", "Where I've Worked", "Experience"],
  ["projects", "Projects", "What I've Built", "Projects"],
  ["skills", "Skills", "What I Work With", "Skills & Certifications"],
  ["recommendations", "Recommendations", "In Their Words", "Recommendations"],
  ["terminal", "Console", "Read-Only", "Prefer To Query It?"],
  ["contact", "Contact"],
];

// The sections actually shown. An exported file is a snapshot without scripts, so the
// console (which needs them) is left out there.
let shown = SECTIONS;

// In-page links are real "#id" anchors so they still work in a script-less export.
function jump(id, smooth, attrs, ...children) {
  return h(
    "a",
    {
      href: "#" + id,
      ...attrs,
      onclick: (e) => {
        e.preventDefault();
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      },
    },
    ...children,
  );
}

// A full-width section. Every other one is tinted, so they read as separate bands.
function band(id, ...children) {
  const index = shown.findIndex(([sid]) => sid === id);
  return h("section", { class: "band" + (index % 2 ? " tint" : ""), id }, h("div", { class: "wrap" }, ...children));
}

// A section with the usual centered heading.
function section(id, ...children) {
  const [, , eyebrow, title] = SECTIONS.find(([sid]) => sid === id);
  return band(id, h("div", { class: "head reveal" }, h("span", { class: "eyebrow" }, eyebrow), h("h2", {}, title)), ...children);
}

const points = (items) => h("ul", { class: "points" }, items.map((p) => h("li", {}, p)));
const pills = (items) => h("div", { class: "pills" }, items.map((t) => h("span", { class: "pill" }, t)));

// ---- résumé download -----------------------------------------------------

// Every "Download Résumé" button on the page. They stay hidden until a résumé is stored.
const resumeButtons = [];

function resumeButton() {
  const button = h("a", { class: "btn", hidden: true }, icon("download"), "Download Résumé");
  resumeButtons.push(button);
  return button;
}

function showResume(resume) {
  for (const button of resumeButtons) {
    button.hidden = !resume;
    if (resume) {
      button.href = resume.url;
      button.setAttribute("download", resume.name);
    } else {
      button.removeAttribute("href");
    }
  }
}

// ---- menu ----------------------------------------------------------------

function dock(staticMode, navButtons) {
  return h(
    "nav",
    { class: "dock", "aria-label": "Sections" },
    h(
      "div",
      { class: "dock-in" },
      jump("top", !staticMode, { class: "mark", "aria-label": "Back to top" }, profile.initials),
      shown.map(([id, label]) => {
        const button = jump(id, !staticMode, {}, label);
        navButtons.set(id, button);
        return button;
      }),
    ),
  );
}

// ---- hero ----------------------------------------------------------------

// Swaps the round picture: the stored photo when there is one, otherwise the initials.
let showPhoto = () => {};

function avatar(photo) {
  const inner = h("span", { class: "avatar-in" });
  const pct = (ratio) => (ratio * 100).toFixed(2) + "%";
  let current;
  showPhoto = (url) => {
    url = url || null;
    if (url === current) return;
    current = url;
    if (!url) {
      inner.replaceChildren(profile.initials);
      return;
    }
    const crop = profile.photoCrop;
    const style = crop
      ? { width: pct(crop.width / crop.size), left: pct(-crop.x / crop.size), top: pct(-crop.y / crop.size) }
      : { width: "100%", height: "100%", left: "0", top: "0", objectFit: "cover" };
    inner.replaceChildren(h("img", { src: url, alt: `Portrait of ${profile.first} ${profile.last}`, style }));
  };
  showPhoto(photo);
  return h("span", { class: "avatar" }, inner);
}

function typeBoot(el, staticMode) {
  const command = profile.boot.command;
  const result = h("span", { class: "ok" }, "  " + profile.boot.result);
  if (staticMode) {
    el.append(command, result);
    return;
  }
  const text = document.createTextNode("");
  el.append(text);
  let i = 0;
  const tick = () => {
    i++;
    text.data = command.slice(0, i);
    if (i < command.length) setTimeout(tick, 38);
    else setTimeout(() => el.append(result), 450);
  };
  setTimeout(tick, 600);
}

// A stat's number as text, e.g. "2.1M+".
function statText(stat, value) {
  return value.toFixed(stat.decimals || 0) + stat.suffix;
}

function hero(staticMode, photo, counters) {
  const boot = h("div", { class: "boot" });
  typeBoot(boot, staticMode);
  const { before, accent, after } = profile.headline;
  return h(
    "header",
    { class: "hero wrap", id: "top" },
    avatar(photo),
    profile.current
      ? jump(
          "experience",
          !staticMode,
          { class: "now" },
          h("i", { class: "now-dot" }),
          h("span", {}, "Currently ", profile.current.role, " @ ", h("b", {}, profile.current.org)),
        )
      : null,
    h("h1", { class: "name" }, profile.first, " ", h("em", {}, profile.last)),
    h("p", { class: "tagline" }, before, h("em", {}, accent), after),
    h("ul", { class: "roles", "aria-label": "Focus areas" }, profile.roles.map((role) => h("li", {}, role))),
    h(
      "div",
      { class: "cta" },
      jump("experience", !staticMode, { class: "btn solid" }, "View My Work"),
      jump("contact", !staticMode, { class: "btn" }, icon("mail"), "Get In Touch"),
      resumeButton(),
    ),
    // The key numbers, shown as the result of the query typed above them.
    h(
      "div",
      { class: "tile result reveal" },
      boot,
      h(
        "div",
        { class: "figures" },
        stats.map((stat) => {
          const number = h("b", {}, statText(stat, stat.value));
          counters.set(number, stat);
          return h("div", { class: "figure" }, number, h("span", {}, stat.label));
        }),
      ),
    ),
  );
}

// ---- sections ------------------------------------------------------------

function aboutSection() {
  const courses = education.courses || [];
  const languages = education.languages || [];
  return section(
    "about",
    h(
      "div",
      { class: "bento" },
      h(
        "div",
        { class: "tile bio reveal" },
        profile.bio.map((p) => h("p", {}, p)),
        h("div", { class: "where" }, icon("pin"), profile.location),
      ),
      h(
        "div",
        { class: "tile wash edu reveal" },
        h("div", { class: "label" }, "Education"),
        h("h3", {}, education.school),
        h("div", { class: "muted" }, education.degree),
        education.minor ? h("div", { class: "muted" }, "Minor in " + education.minor) : null,
        h(
          "div",
          { class: "pills" },
          h("span", { class: "pill gold" }, education.when),
          education.gpa ? h("span", { class: "pill" }, "GPA " + education.gpa) : null,
        ),
        courses.length ? h("ul", { class: "courses" }, courses.map((c) => h("li", {}, c))) : null,
      ),
      languages.length
        ? h(
            "div",
            { class: "tile langs reveal" },
            h("div", { class: "label" }, "Languages"),
            h("div", { class: "words" }, languages.map((l) => h("span", {}, l))),
          )
        : null,
      (education.orgs || []).map((o) =>
        h(
          "div",
          { class: "tile club reveal" },
          h("div", { class: "label" }, "Campus"),
          h("h3", {}, o.name),
          h("small", {}, `${o.role} · ${o.when}`),
        ),
      ),
    ),
  );
}

// One role's details.
function jobPanel(job) {
  return h(
    "article",
    { class: "tile xp-panel" + (job.featured ? " featured" : "") },
    h(
      "div",
      { class: "xp-head" },
      h("div", {}, h("h3", {}, job.role), h("div", { class: "xp-org" }, h("b", {}, job.org), " · " + job.place)),
      h(
        "div",
        { class: "xp-when" },
        h("span", {}, job.when),
        job.current ? h("span", { class: "chip-now" }, "Current Role") : null,
      ),
    ),
    points(job.points),
    pills(job.tags),
  );
}

// Roles are tabs: pick a company on the left, read about it on the right. An exported file
// has no scripts, so there every role is simply listed in full.
function experienceSection(isExport) {
  const panels = experience.map(jobPanel);
  if (isExport) return section("experience", h("div", { class: "xp-panels" }, panels));

  const select = (index, focus) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
  };
  const tabs = experience.map((job, i) =>
    h(
      "button",
      { class: "xp-tab", type: "button", role: "tab", id: "xp-tab-" + i, "aria-controls": "xp-panel-" + i, onclick: () => select(i) },
      h("b", {}, job.org),
      h("span", {}, job.role),
      h("small", {}, job.when),
    ),
  );
  panels.forEach((panel, i) => {
    panel.id = "xp-panel-" + i;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "xp-tab-" + i);
  });
  const list = h("div", { class: "xp-tabs", role: "tablist", "aria-label": "Roles" }, tabs);
  list.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const at = tabs.indexOf(document.activeElement);
    select((at + step + tabs.length) % tabs.length, true);
  });
  select(0);
  return section("experience", h("div", { class: "xp reveal" }, list, h("div", { class: "xp-panels" }, panels)));
}

// The picture at the top of a project card. See the note above `projects` in content.js.
function projectViz(project) {
  if (project.figures) {
    return h(
      "div",
      { class: "figs" },
      project.figures.map((fig) => h("div", { class: "fig" }, h("b", {}, fig.value), h("span", {}, fig.label))),
    );
  }
  if (project.steps) {
    return h("div", { class: "flow" }, project.steps.flatMap((step, i) => [i ? h("em", {}, "→") : null, h("span", {}, step)]));
  }
  if (project.facets) {
    return h(
      "div",
      {},
      h("div", { class: "label" }, project.facets.label),
      h("div", { class: "facets" }, project.facets.items.map((item) => h("span", {}, item))),
    );
  }
  return null;
}

function projectsSection() {
  return section(
    "projects",
    h(
      "div",
      { class: "pgrid" },
      projects.map((project) =>
        h(
          "article",
          { class: "tile pcard reveal" },
          h(
            "div",
            { class: "pviz" },
            h("div", { class: "pkind" }, h("span", {}, project.file), h("span", {}, project.when)),
            projectViz(project),
          ),
          h("div", { class: "pbody" }, h("h3", {}, project.title), points(project.points), pills(project.tools)),
        ),
      ),
    ),
  );
}

function skillsSection() {
  const medal = (item, status) =>
    h(
      "div",
      { class: "medal reveal" + (status ? " wip" : "") },
      h("div", { class: "disc" }, h("span", {}, icon("award"))),
      h("b", {}, item.name),
      h("small", {}, item.issuer),
      status ? h("em", {}, status) : null,
    );
  return section(
    "skills",
    h(
      "div",
      { class: "sgroups" },
      skills.map((group) => h("div", { class: "sgroup reveal" }, h("h3", {}, group.group), pills(group.items))),
    ),
    h("div", { class: "sub reveal" }, "Certifications"),
    h(
      "div",
      { class: "medals" },
      certifications.map((cert) => medal(cert)),
      learning.map((item) => medal(item, item.status)),
    ),
  );
}

// Recommendations that have their text. While editing (not exporting), ones still waiting for
// their text show too, as "pending" entries.
function visibleRecommendations(isExport) {
  return recommendations.filter((rec) => rec.quote || !isExport);
}

function recommendationsSection(items) {
  return section(
    "recommendations",
    h(
      "div",
      { class: "quotes" },
      items.map((rec) => {
        const byline = [rec.title, rec.relationship].filter(Boolean).join(" · ");
        const who = h(
          "figcaption",
          {},
          h("b", {}, rec.name),
          byline ? h("span", {}, byline) : null,
          rec.source === "LinkedIn" ? link(profile.linkedin.url, {}, "Via LinkedIn ", icon("arrow")) : null,
        );
        if (!rec.quote) {
          return h(
            "figure",
            { class: "tile quote pending reveal" },
            h(
              "p",
              { class: "rec-hint" },
              `Waiting for text: paste ${rec.name}'s recommendation into the chat and it will appear here. This entry is left out of exported files until then.`,
            ),
            who,
          );
        }
        return h("figure", { class: "tile quote reveal" }, h("blockquote", {}, rec.quote), who);
      }),
    ),
  );
}

function terminalSection() {
  return section("terminal", h("div", { class: "reveal" }, mountTerminal(data)));
}

function contactSection() {
  return band(
    "contact",
    h(
      "div",
      { class: "cta-panel reveal" },
      h("p", { class: "big" }, "Let's ", h("em", {}, "connect.")),
      h("p", { class: "contact-note" }, profile.contactNote),
      link("mailto:" + profile.email, { class: "mail" }, profile.email),
      h(
        "div",
        { class: "cta" },
        link(profile.linkedin.url, { class: "btn solid" }, icon("linkedin"), "LinkedIn"),
        profile.github ? link(profile.github.url, { class: "btn" }, icon("code"), "GitHub") : null,
        resumeButton(),
      ),
    ),
  );
}

// ---- motion --------------------------------------------------------------

function countUp(el, stat) {
  const started = performance.now();
  const duration = 1300;
  const step = (now) => {
    const t = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = statText(stat, stat.value * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setUpMotion(root, counters, navButtons) {
  const revealed = (el) => {
    el.classList.add("in");
    for (const number of el.querySelectorAll("b")) {
      if (counters.has(number)) countUp(number, counters.get(number));
    }
  };
  const targets = root.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in"));
    return;
  }
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal.unobserve(entry.target);
        revealed(entry.target);
      }
    },
    { threshold: 0.12 },
  );
  targets.forEach((el) => reveal.observe(el));

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const [id, button] of navButtons) button.classList.toggle("on", id === entry.target.id);
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  root.querySelectorAll("section.band").forEach((el) => spy.observe(el));
}

// ---- stored files --------------------------------------------------------

function showAssets(assets) {
  showPhoto(assets && assets.photo);
  showResume(assets && assets.resume);
}

// ---- main ----------------------------------------------------------------

export default {
  async main(gadget) {
    let assets = { photo: null, resume: null };
    try {
      assets = await gadget.getAssets();
    } catch (error) {
      console.error("Could not load the photo and résumé:", error);
    }

    const isExport = typeof globalThis.gadgetExportFormatId !== "undefined";
    const recs = visibleRecommendations(isExport);
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const staticMode = isExport || reduced;

    document.title = `${profile.first} ${profile.last} — Portfolio`;
    // Without this, phones lay the page out as a zoomed-out desktop page once it is hosted.
    document.head.append(
      h("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      h("meta", { name: "theme-color", content: "#0b0a14" }),
    );
    document.head.append(h("style", {}, css));
    // The browser-tab icon: an "N" in the page's violet, coral and gold.
    document.head.append(h("link", { rel: "icon", type: "image/svg+xml", href: "data:image/svg+xml," + encodeURIComponent(FAVICON_SVG) }));
    document.body.classList.toggle("static", staticMode);
    shown = SECTIONS.filter(([id]) => {
      if (id === "terminal") return !isExport;
      if (id === "recommendations") return recs.length > 0;
      return true;
    });

    const navButtons = new Map();
    const counters = new Map();
    const page = h(
      "div",
      { class: "page" },
      dock(staticMode, navButtons),
      hero(staticMode, assets.photo, counters),
      h(
        "main",
        {},
        aboutSection(),
        experienceSection(isExport),
        projectsSection(),
        skillsSection(),
        recs.length ? recommendationsSection(recs) : null,
        isExport ? null : terminalSection(),
        contactSection(),
      ),
      h("footer", {}, h("div", { class: "wrap" }, `© ${new Date().getFullYear()} ${profile.first} ${profile.last} · ${profile.footer}`)),
    );

    // Background layers, back to front: color glows (they drift unless in static mode), then
    // the flowing chart lines.
    document.body.append(h("div", { class: "aurora", "aria-hidden": "true" }, h("i"), h("i"), h("i")));
    document.body.append(page);
    // Exported files have embedded-file links removed, so the button would do nothing there.
    showResume(isExport ? null : assets.resume);

    if (!staticMode) setUpMotion(page, counters, navButtons);
  },
};
