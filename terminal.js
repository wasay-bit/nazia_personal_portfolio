// The interactive "query console" section: visitors can type commands, or simple SQL such as
// SELECT * FROM experience; to read the résumé. It is not a real SQL engine: it only looks at
// which table a query names and prints that part of the résumé.
// Output is built to be skimmed: each command prints one spaced-out block, and long items
// (jobs, projects) are collapsed to a headline that expands when tapped.

import { h, link } from "./dom.js";

// Other names a visitor might reasonably type for a table.
const ALIASES = {
  me: "whoami",
  profile: "whoami",
  portfolio: "whoami",
  bio: "about",
  stats: "highlights",
  numbers: "highlights",
  jobs: "experience",
  work: "experience",
  certifications: "certs",
  certificates: "certs",
  school: "education",
  ls: "tables",
  "\\dt": "tables",
};

export function mountTerminal(data) {
  const { profile, experience, projects, skills, certifications, education } = data;
  // The database name is hidden on phones (see styles), leaving room to type.
  const prompt = () =>
    h("span", { class: "t-prompt" }, h("span", { class: "t-host" }, `${profile.handle}_portfolio`), "=>");

  const out = h("div", { class: "term-out", role: "log", "aria-live": "polite" });
  const input = h("input", {
    class: "term-in",
    type: "text",
    autocomplete: "off",
    autocapitalize: "off",
    autocorrect: "off",
    spellcheck: "false",
    "aria-label": "Console command",
    placeholder: "Type a command, e.g. help",
  });

  const text = (cls, ...children) => h("div", { class: "t-line " + (cls || "") }, ...children);
  const hint = (message) => text("t-hint", message);

  // A two-column list: a short label, then its value. Rows without a value are skipped.
  const rows = (pairs) =>
    h(
      "dl",
      { class: "t-rows" },
      pairs.filter(([, value]) => value).map(([key, value]) => [h("dt", {}, key), h("dd", {}, value)]),
    );

  // A headline that expands to show its bullet points.
  const entry = ({ title, meta, tags, points }) =>
    h(
      "details",
      { class: "t-entry" },
      h(
        "summary",
        {},
        h("span", { class: "t-title" }, title),
        h("span", { class: "t-meta" }, meta),
        tags && tags.length ? h("span", { class: "t-tags" }, tags.map((t) => h("i", {}, t))) : null,
      ),
      h("ul", {}, points.map((p) => h("li", {}, p))),
    );

  const readOnly = () => [
    text("t-warn", "ERROR: permission denied. This portfolio is read-only."),
    text("t-dim", "Nothing was changed. The data is clean and it is staying that way."),
  ];

  const commands = {
    help: {
      desc: "List available commands",
      run: () => [
        rows(
          Object.entries(commands)
            .filter(([, c]) => c.desc)
            .map(([name, c]) => [name, c.desc]),
        ),
        hint("SQL works too: SELECT * FROM experience;"),
      ],
    },
    whoami: {
      desc: "Who is this?",
      run: () => [
        text("t-name", `${profile.first} ${profile.last}`),
        text("", profile.roles.join("  ·  ")),
        profile.current
          ? text("", "Currently ", profile.current.role, " @ ", h("b", { class: "t-org" }, profile.current.org))
          : null,
        text("t-dim", profile.tagline),
      ],
    },
    about: {
      desc: "Short bio",
      run: () => profile.bio.map((p) => h("p", { class: "t-para" }, p)),
    },
    highlights: {
      desc: "Key numbers",
      run: () => [rows((data.stats || []).map((s) => [s.value.toFixed(s.decimals || 0) + s.suffix, s.label]))],
    },
    experience: {
      desc: "Work history",
      run: () => [
        ...experience.map((job) =>
          entry({
            title: job.role,
            meta: `${job.org}  ·  ${job.when}  ·  ${job.place}`,
            tags: job.tags,
            points: job.points,
          }),
        ),
        hint("Tap a role to expand the details."),
      ],
    },
    projects: {
      desc: "Academic projects",
      run: () => [
        ...projects.map((p) => entry({ title: p.title, meta: p.when, tags: p.tools, points: p.points })),
        hint("Tap a project to expand the details."),
      ],
    },
    skills: {
      desc: "Tools and methods",
      run: () => [rows(skills.map((s) => [s.group, s.items.join("  ·  ")]))],
    },
    certs: {
      desc: "Certifications",
      run: () => [
        h(
          "ul",
          { class: "t-checks" },
          certifications.map((c) => h("li", {}, `${c.issuer} ${c.name}`)),
          (data.learning || []).map((l) => h("li", { class: "t-wip" }, `${l.issuer} ${l.name}  (${l.status})`)),
        ),
      ],
    },
    education: {
      desc: "School",
      run: () => [
        rows([
          ["School", education.school],
          ["Degree", education.degree],
          ["Minor", education.minor],
          ["Graduation", education.when],
          ["GPA", education.gpa],
          ["Courses", (education.courses || []).join("  ·  ")],
          ["Clubs", (education.orgs || []).map((o) => o.name).join("  ·  ")],
          ["Languages", (education.languages || []).join("  ·  ")],
        ]),
      ],
    },
    contact: {
      desc: "How to reach me",
      run: () => [
        rows([
          ["Email", link("mailto:" + profile.email, {}, profile.email)],
          ["LinkedIn", link(profile.linkedin.url, {}, profile.linkedin.label)],
          ["GitHub", profile.github ? link(profile.github.url, {}, profile.github.label) : null],
        ]),
      ],
    },
    tables: {
      desc: "List the tables you can query",
      run: () => [
        text("", "about   highlights   experience   projects   skills   certs   education   contact"),
        hint("Try: SELECT * FROM projects;"),
      ],
    },
    clear: { desc: "Clear the screen" },
    sudo: { run: readOnly },
  };

  // Works out which command a typed line means, or null when it isn't one.
  function resolve(typed) {
    const line = typed.toLowerCase().replace(/[;\s]+$/, "");
    const words = line.split(/\s+/);
    let name = words[0];
    if (name === "select") {
      const from = line.match(/\bfrom\s+([a-z_.\\]+)/);
      if (!from) return null;
      name = from[1].split(".").pop();
    } else if (/^(show|list)\s+tables$/.test(line)) {
      name = "tables";
    } else if (/^(drop|delete|truncate|update|insert|alter|create|grant)$/.test(name)) {
      name = "sudo";
    } else if (/^(cat|cd|open|describe|desc)$/.test(name) && words[1]) {
      name = words[1].replace(/\..*$/, "").replace(/\/$/, "");
    }
    name = ALIASES[name] || name;
    return Object.prototype.hasOwnProperty.call(commands, name) ? name : null;
  }

  function run(raw) {
    const typed = raw.trim();
    const name = typed ? resolve(typed) : null;
    if (name === "clear") {
      out.replaceChildren();
      return;
    }

    const block = h("div", { class: "t-run" }, h("div", { class: "t-cmd" }, prompt(), " ", typed));
    if (typed) {
      const command = name ? commands[name] : null;
      if (command && command.run) block.append(...command.run().filter(Boolean));
      else block.append(text("t-warn", "ERROR: I don't know that command or table."), hint("Try 'help' or SHOW TABLES;"));
    }
    out.append(block);
    // Show the start of the new output, not the end, so it reads top-down.
    out.scrollTop = Math.max(0, block.offsetTop - 4);
  }

  const history = [];
  let cursor = 0;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const value = input.value;
      if (value.trim()) history.push(value);
      cursor = history.length;
      input.value = "";
      run(value);
    } else if (e.key === "ArrowUp") {
      if (cursor > 0) cursor--;
      input.value = history[cursor] ?? "";
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      if (cursor < history.length) cursor++;
      input.value = history[cursor] ?? "";
      e.preventDefault();
    }
  });

  const chips = h(
    "div",
    { class: "term-chips" },
    [
      ["Who Am I", "SELECT * FROM me;"],
      ["Experience", "SELECT * FROM experience;"],
      ["Projects", "SELECT * FROM projects;"],
      ["Skills", "SELECT * FROM skills;"],
      ["Certs", "SELECT * FROM certs;"],
      ["Contact", "SELECT * FROM contact;"],
      ["Drop Table", "DROP TABLE experience;"],
    ].map(([label, cmd]) => h("button", { type: "button", onclick: () => run(cmd) }, label)),
  );

  const body = h("div", { class: "term-body" }, out, h("label", { class: "term-row" }, prompt(), input));

  // Clicking anywhere in the console focuses the input, unless the visitor is selecting text
  // or using something clickable inside the output.
  body.addEventListener("click", (e) => {
    if (e.target.closest("a, summary, details")) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) input.focus({ preventScroll: true });
  });

  out.append(
    h(
      "div",
      { class: "t-run" },
      text("t-dim", "Welcome. This is a read-only query console into my résumé."),
      hint("Type 'help', write a query, or tap one below."),
    ),
  );
  run("SELECT * FROM me;");

  return h(
    "div",
    { class: "term" },
    h(
      "div",
      { class: "term-bar" },
      h("span", { class: "term-tab" }, "query.sql"),
      h("span", { class: "term-title" }, `${profile.handle}_portfolio · read-only`),
    ),
    body,
    chips,
  );
}
