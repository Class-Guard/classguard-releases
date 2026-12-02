// ClassGuard quick help: a small "Need help?" panel on the website. It isn't AI: it matches a question to ClassGuard's
// own help answers (written here, from the website and support replies) and links to the right place. Nothing typed is
// sent anywhere. Uses the site's theme tokens (theme.css), so it follows light and dark mode.
(() => {
  const SITE = location.pathname.endsWith("parent.html") ? "./" : "";
  const A = (href, text) => `<a href="${href}">${text}</a>`;
  const SUPPORT = A(SITE + "index.html#support", "send us a message");
  const DISCORD = A("https://discord.gg/fjejxMxQq2", "the ClassGuard Discord");
  const TICKET = `open a ticket in ${DISCORD} (#support)`;

  // Each answer: words people use (any match scores), and the reply. Keep replies short and true to the app.
  const KB = [
    { q: "How do I install ClassGuard?", k: ["install", "download", "setup", "set up", "get it", "installer", "start"],
      a: `Download it from ${A(SITE + "index.html", "the ClassGuard home page")} (the Download buttons at the top). The installer asks a few questions (your school, the school day and a PIN), then ClassGuard opens ready to go. It takes about ten minutes. A parent should choose the PIN.` },
    { q: "Windows says \"Windows protected your PC\"", k: ["windows protected", "smartscreen", "run anyway", "unrecognised", "unrecognized", "warning windows"],
      a: `That's expected for now: ClassGuard isn't signed with a paid certificate yet. Choose <b>More info</b>, then <b>Run anyway</b>. It needs Windows 10 or 11, 64-bit.` },
    { q: "My Mac says it can't check the installer", k: ["can't check", "cannot check", "open anyway", "unidentified", "gatekeeper", "malware", "damaged", "mac warning"],
      a: `Open <b>System Settings → Privacy &amp; Security</b>, scroll down and choose <b>Open Anyway</b>. ClassGuard needs a Mac with Apple silicon (M1 or newer) and macOS 14 or later.` },
    { q: "Which computers does it work on?", k: ["mac", "windows", "chromebook", "ipad", "iphone", "android", "phone", "linux", "intel", "requirements", "compatible", "work on"],
      a: `Mac (Apple silicon, macOS 14 or later) and Windows 10 or 11 (64-bit). It doesn't run on Chromebooks, iPads or phones yet. A Mac and a PC can be kept in sync with Pro.` },
    { q: "How do updates work?", k: ["update", "updates", "new version", "latest version", "version"],
      a: `ClassGuard updates itself. Every update is signed and checked before it installs. To get one straight away: <b>Settings → Check for updates</b>.` },
    { q: "I forgot the PIN", k: ["forgot", "forgotten", "reset pin", "pin reset", "lost pin", "pin", "passcode", "locked out"],
      a: `Ask whoever set ClassGuard up first. If nobody knows it, ${TICKET} and choose <b>Forgot my PIN</b>, or ${SUPPORT}. We'll need the student's email and a parent's email, and <b>a parent has to approve the reset</b>. Blocking keeps working the whole time. Never send us the PIN or a password.` },
    { q: "Can a student turn it off?", k: ["turn off", "turn it off", "disable", "get around", "bypass", "quit", "uninstall", "remove", "kill", "stop it"],
      a: `Changing the rules, ending a focus session early, quitting or removing ClassGuard all need the PIN, and parents can get a notification if protection stops. No blocker is perfect: an administrator account on the computer can get around any of them, so ClassGuard warns parents if the student's account is an administrator.` },
    { q: "How do I get a break?", k: ["break", "time off", "unblock", "free time", "allow", "let me", "blocked", "tiktok", "youtube", "game"],
      a: `Send a <b>break request</b> in ClassGuard. A linked parent gets a notification and can approve it (with a time limit) or decline it on the parent page. The ClassGuard team can't unblock anything on someone's computer: that's up to whoever set it up.` },
    { q: "How does the homework lock work?", k: ["homework", "assignment", "due", "task", "finished", "done", "tick", "approval"],
      a: `Unfinished homework can keep distractions locked: all the time, in school hours, or until an evening cut-off. Ticking work off needs the PIN, or the student can send it to a parent to approve as done on the parent page.` },
    { q: "What's Holiday Mode?", k: ["holiday", "holidays", "vacation", "weekend", "school holidays"],
      a: `Holiday Mode relaxes the school-day rules for a break from school. It's turned on with the PIN, or a student can ask for it and a parent approves. With Pro you can schedule holidays ahead of time.` },
    { q: "What's a focus session?", k: ["focus", "study session", "countdown", "timer", "study block"],
      a: `A focus session locks everything for a set time so you can get through a study block. Ending early needs the PIN. Common VPN apps are switched off while anything is locked.` },
    { q: "How do I link a parent?", k: ["link", "parent", "parents", "mum", "mom", "dad", "add a parent", "code", "connect"],
      a: `On the student's computer: <b>ClassGuard → Settings → Account &amp; devices → Parents → Add a parent</b>. It shows a 6-digit code. The parent opens ${A(SITE + "parent.html", "the parent page")}, signs in with Google and types the code. You can link more than one child.` },
    { q: "Parents: how do notifications work?", k: ["notification", "notifications", "notify", "alert", "alerts", "email me", "push", "phone"],
      a: `On ${A(SITE + "parent.html", "the parent page")}: <b>Settings → Notifications → Turn on</b>. On iPhone, add the parent page to your Home Screen first (Share → Add to Home Screen) and open it from there. You can also turn on <b>Email me too</b>, and send yourself a test.` },
    { q: "What does the parent page show?", k: ["parent page", "summary", "weekly", "see what", "monitor", "spy", "history", "websites visited"],
      a: `A weekly summary: homework on time, focus time and what's coming up, plus break requests, homework approvals and alerts. Parents see the homework list, and what each task says only if the student shares it. <b>Never websites or apps.</b>` },
    { q: "How much is Pro?", k: ["price", "cost", "how much", "pro", "premium", "pay", "subscription", "buy", "sale", "discount", "trial", "free"],
      a: `ClassGuard is free forever. Pro is <b>$39 a year or $4.99 a month</b> (Australian dollars, no GST charged), and any current sale is shown ${A(SITE + "index.html#pricing", "on the pricing section")}. Every new account can try 14 days of Pro free in the app, with no card needed.` },
    { q: "How do I cancel Pro?", k: ["cancel", "manage subscription", "stop paying", "change plan", "monthly", "yearly", "refund", "charged", "receipt", "invoice", "billing"],
      a: `Cancel any time: <b>ClassGuard → Settings → Account → Manage subscription</b>, or ${A(SITE + "parent.html", "the parent page")} if a parent pays. Pro keeps working until the end of the period paid for. For refunds or a charge you don't recognise, ${SUPPORT}.` },
    { q: "Pro isn't showing up", k: ["not showing", "didn't get pro", "still free", "pro missing", "not unlocked", "paid but"],
      a: `Make sure ClassGuard is signed in with the same Google account that bought Pro (<b>Settings → Account</b>), then reopen it. Still missing? ${SUPPORT} with the email you paid with.` },
    { q: "What does ClassGuard collect?", k: ["privacy", "data", "collect", "tracking", "safe", "personal", "information", "delete account", "delete my"],
      a: `Homework, the timetable and the PIN stay on your computers. Parents see summaries and the homework list. Everything is in ${A(SITE + "privacy.html", "the privacy policy")}, including how to delete your account.` },
    { q: "Does it work at school / with my timetable?", k: ["timetable", "school", "bell", "periods", "week a", "week b", "recess", "lunch", "class"],
      a: `Yes. ClassGuard follows the school timetable: distractions lock when the bell goes and come back at recess, lunch and free periods. Week A / Week B timetables and any school's bell times work.` },
    { q: "Something isn't working", k: ["bug", "broken", "crash", "error", "not working", "doesn't work", "problem", "issue", "help"],
      a: `Sorry about that! Report it in ${DISCORD} (<b>Report a bug</b> in #bug-reports), or ${SUPPORT}. Include Mac or Windows, your ClassGuard version (Settings → About) and what happened.` },
    { q: "How do I contact support?", k: ["contact", "support", "email", "talk to", "human", "person", "team"],
      a: `${SUPPORT}, email support@classguard.app, or ${TICKET}. Never include a PIN or password.` },
  ];

  const norm = (t) => " " + t.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ") + " ";
  function find(text) {
    const t = norm(text);
    let best = null, top = 0;
    for (const e of KB) {
      let s = 0;
      // Phrases anywhere; single words at the start of a word ("break" finds "breaks"), short words exactly.
      for (const k of e.k) if (k.includes(" ") ? t.includes(k) : t.includes(" " + k + (k.length <= 3 ? " " : ""))) s += k.includes(" ") ? 3 : 2;
      if (norm(e.q) === t) s += 5;
      if (s > top) { top = s; best = e; }
    }
    return top >= 2 ? best : null;
  }

  const css = `
  .cgh-btn { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 60;
    display: inline-flex; align-items: center; gap: 8px; height: 46px; padding: 0 18px 0 14px; border-radius: 999px; border: 0; cursor: pointer;
    background: var(--btn); color: var(--btn-ink); font: 500 15px/1 inherit; box-shadow: 0 10px 28px var(--shadow), 0 2px 6px var(--shadow);
    transition: transform 160ms cubic-bezier(.23,1,.32,1), background-color 150ms ease; }
  .cgh-btn:hover { background: var(--btn-hover); transform: translateY(-1px); }
  .cgh-btn svg { width: 20px; height: 20px; }
  .cgh-btn[aria-expanded="true"] { transform: scale(.92); opacity: 0; pointer-events: none; }
  .cgh { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 61;
    width: min(380px, calc(100vw - 32px)); height: min(560px, calc(100vh - 32px)); display: flex; flex-direction: column;
    background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: 20px; overflow: hidden;
    box-shadow: 0 24px 60px var(--shadow), 0 2px 10px var(--shadow); transform-origin: bottom right;
    animation: cgh-in 220ms cubic-bezier(.23,1,.32,1); }
  .cgh[hidden] { display: none; }
  .cgh-top { display: flex; align-items: center; gap: 12px; padding: 16px 16px 14px 18px; border-bottom: 1px solid var(--line); }
  .cgh-top img { width: 34px; height: 34px; border-radius: 9px; }
  .cgh-top b { display: block; font-size: 16px; } .cgh-top small { color: var(--muted); font-size: 13px; }
  .cgh-x { margin-left: auto; width: 36px; height: 36px; border-radius: 10px; border: 0; background: transparent; color: var(--muted); cursor: pointer; font-size: 22px; line-height: 1; }
  .cgh-x:hover { background: var(--panel2); color: var(--ink); }
  .cgh-log { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; overscroll-behavior: contain; }
  .cgh-msg { max-width: 88%; padding: 10px 13px; border-radius: 14px; font-size: 14.5px; line-height: 1.5; animation: cgh-pop 200ms cubic-bezier(.23,1,.32,1); }
  .cgh-msg.bot { background: var(--panel2); border-top-left-radius: 4px; align-self: flex-start; }
  .cgh-msg.me { background: var(--btn); color: var(--btn-ink); border-top-right-radius: 4px; align-self: flex-end; }
  .cgh-msg a { color: var(--accent); font-weight: 500; } .cgh-msg.me a { color: inherit; }
  .cgh-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 16px 10px; }
  .cgh-chip { border: 1px solid var(--line-strong); background: transparent; color: var(--ink); border-radius: 999px; padding: 7px 12px; font: 400 13.5px/1.2 inherit; cursor: pointer; text-align: left; }
  .cgh-chip:hover { background: var(--panel2); }
  .cgh-form { display: flex; gap: 8px; padding: 12px 12px 8px; border-top: 1px solid var(--line); }
  .cgh-form input { flex: 1; min-width: 0; height: 42px; padding: 0 12px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--bg); color: var(--ink); font: 400 15px inherit; }
  .cgh-form input:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
  .cgh-form button { height: 42px; padding: 0 16px; border-radius: 12px; border: 0; background: var(--btn); color: var(--btn-ink); font: 500 15px inherit; cursor: pointer; }
  .cgh-note { margin: 0; padding: 0 16px 12px; color: var(--muted); font-size: 12px; }
  @keyframes cgh-in { from { opacity: 0; transform: translateY(10px) scale(.96); } }
  @keyframes cgh-pop { from { opacity: 0; transform: translateY(4px); } }
  @media (max-width: 480px) { .cgh { right: 0; bottom: 0; width: 100vw; height: min(86vh, 640px); border-radius: 20px 20px 0 0; } .cgh-btn span { display: none; } .cgh-btn { padding: 0 13px; } }
  @media (prefers-reduced-motion: reduce) { .cgh, .cgh-msg { animation: none; } .cgh-btn { transition: none; } }
  @media print { .cgh-btn, .cgh { display: none !important; } }`;

  function start() {
    const style = document.createElement("style"); style.textContent = css; document.head.append(style);
    const btn = document.createElement("button");
    btn.className = "cgh-btn"; btn.type = "button"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "cgh");
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c-4.7 0-8.5 3.3-8.5 7.4 0 2.3 1.2 4.4 3.1 5.7L6 20.5l4.1-2.3c.6.1 1.2.2 1.9.2 4.7 0 8.5-3.3 8.5-7.5S16.7 3.5 12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.9 9.3a2.2 2.2 0 1 1 3 2c-.6.3-.9.7-.9 1.3v.3M12 15.2v.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span>Need help?</span>`;
    const panel = document.createElement("div");   // not a <section>: the pages style those with big padding
    panel.className = "cgh"; panel.id = "cgh"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "ClassGuard quick help");
    panel.innerHTML = `<div class="cgh-top"><img src="${SITE}logo.png" alt=""><div><b>Quick help</b><small>Answers from ClassGuard's help pages</small></div>
      <button class="cgh-x" type="button" aria-label="Close help">×</button></div>
      <div class="cgh-log" role="log" aria-live="polite"></div>
      <div class="cgh-chips"></div>
      <form class="cgh-form"><input type="text" placeholder="Ask a question…" aria-label="Your question" maxlength="200" autocomplete="off"><button type="submit">Ask</button></form>
      <p class="cgh-note">Never type a PIN or password here.</p>`;
    document.body.append(btn, panel);
    const log = panel.querySelector(".cgh-log"), chips = panel.querySelector(".cgh-chips"), input = panel.querySelector("input");
    const say = (html, who) => { const m = document.createElement("div"); m.className = "cgh-msg " + who; m.innerHTML = html; log.append(m); log.scrollTop = log.scrollHeight; };
    const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const showChips = (list) => { chips.replaceChildren(); for (const e of list) { const c = document.createElement("button"); c.type = "button"; c.className = "cgh-chip"; c.textContent = e.q; c.onclick = () => ask(e.q); chips.append(c); } };
    const START = [KB[0], KB[5], KB[7], KB[14]];
    function ask(text) {
      text = text.trim(); if (!text) return;
      say(esc(text), "me");
      // Someone who might be in danger gets real help first, never a product answer.
      if (/\b(suicid\w*|kill (my)?self|end (my|it all)|self[- ]?harm\w*|hurt(ing)? myself|cut(ting)? myself|want to die|don'?t want to (live|be here)|abus(e|ed|ing)|unsafe at home)\b/i.test(text)) {
        say(`I'm really sorry you're going through this. You don't have to deal with it alone. Please talk to someone now:<br>• <b>Kids Helpline</b>: <a href="tel:1800551800">1800 55 1800</a> (ages 5 to 25, any time, free) or <a href="https://kidshelpline.com.au">kidshelpline.com.au</a> for web chat<br>• <b>Lifeline</b>: <a href="tel:131114">13 11 14</a>, any time<br>• <b>In danger right now:</b> call <a href="tel:000">000</a><br>A parent, teacher or school counsellor can help too.`, "bot");
        chips.replaceChildren(); return;
      }
      if (/\b\d{4,8}\b/.test(text) && /pin|code|password/i.test(text)) { say("Please don't share a PIN or password here, or anywhere. Nobody from ClassGuard will ever ask for one.", "bot"); return; }
      const hit = find(text);
      setTimeout(() => {
        if (hit) { say(hit.a, "bot"); showChips(KB.filter((e) => e !== hit).filter((e) => e.k.some((k) => hit.k.includes(k)) || START.includes(e)).slice(0, 3)); }
        else { say(`I'm not sure about that one. You can ${SUPPORT}, or ${TICKET}, and someone from the team will help.`, "bot"); showChips(START); }
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280);
    }
    let opened = false;
    const open = () => {
      panel.hidden = false; btn.setAttribute("aria-expanded", "true");
      if (!opened) { opened = true; say("Hi! Ask me anything about ClassGuard: installing, PINs, breaks, parents or Pro.", "bot"); showChips(START); }
      setTimeout(() => input.focus(), 50);
    };
    const close = () => { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); };
    btn.onclick = open;
    panel.querySelector(".cgh-x").onclick = close;
    panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    panel.querySelector("form").onsubmit = (e) => { e.preventDefault(); const t = input.value; input.value = ""; ask(t); };
    window.cgHelp = { open, ask, find };   // for the site tests
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
