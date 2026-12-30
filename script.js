(function () {
  const PASS = "phomolo2027";
  const STORAGE_KEY = "phomolo_proposal_submissions_v1";

  // 1. Preview Access Gate
  const gate = document.getElementById("access-gate");
  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("gate-pass");
  const gateError = document.getElementById("gate-error");

  if (sessionStorage.getItem("phomolo_unlocked") === "yes") {
    gate.classList.add("hidden");
  }
  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (gateInput.value.trim().toLowerCase() === PASS) {
      sessionStorage.setItem("phomolo_unlocked", "yes");
      gate.classList.add("hidden");
    } else {
      gateError.textContent = "Passphrase not recognised. Demo passphrase: phomolo2027";
    }
  });

  // 2. Mobile Navigation
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // 3. KPI Matrix Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });

  // 4. 2027 Gantt Chart (Jan 4 Pre-Phase -> Feb 1–Dec 31 Active Retainer)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const tracks = [
    { label: "0. Preliminary (Starts Jan 4)", states: ["prep", "", "", "", "", "", "", "", "", "", "", ""] },
    { label: "1. Discover & Baseline Audit", states: ["prep", "active-blue", "", "", "", "", "", "", "", "", "", ""] },
    { label: "2. Foundation, SLA & Legal", states: ["", "active-blue", "active-blue", "", "", "", "", "", "", "", "", ""] },
    { label: "3. Off-Peak: QuietRepair (Feb 1)", states: ["", "active-red", "active-red", "active-red", "active-red", "", "", "", "", "", "", ""] },
    { label: "4. Solstice & Equinox Calendar", states: ["", "", "active-red", "", "", "active-red", "", "", "active-red", "", "", "active-red"] },
    { label: "5. Packages & Partner Outreach", states: ["", "", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue"] },
    { label: "6. Broadcasters & Doc. Stage", states: ["", "", "", "active-blue", "active-blue", "active-blue", "", "", "active-blue", "active-blue", "", ""] },
    { label: "7. Ha Penapena Farm Pilot/Grow", states: ["", "prep", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue", "active-blue"] },
    { label: "8. Archive Film, Shoots & Book", states: ["", "", "active-red", "active-red", "active-red", "active-red", "active-red", "active-red", "active-red", "active-red", "active-red", "active-red"] },
    { label: "9. SOPs, Training & Handover", states: ["", "", "", "", "", "", "", "", "", "active-blue", "active-blue", "active-blue"] },
    { label: "Reviews (M3 / M6 / M9 / M12)", states: ["", "", "", "milestone", "", "", "milestone", "", "", "milestone", "", "milestone"] }
  ];

  const gantt = document.getElementById("gantt-chart");
  const grid = document.createElement("div");
  grid.className = "gantt-grid";
  grid.innerHTML = `<div class="gantt-head label-col">Workstream (2027)</div>` +
    months.map((m) => `<div class="gantt-head">${m}</div>`).join("");

  tracks.forEach((track) => {
    const lbl = document.createElement("div");
    lbl.className = "gantt-label";
    lbl.textContent = track.label;
    grid.appendChild(lbl);
    track.states.forEach((st, idx) => {
      const cell = document.createElement("div");
      cell.className = `gantt-cell ${st}`.trim();
      cell.title = `${track.label} — ${months[idx]} 2027`;
      grid.appendChild(cell);
    });
  });
  gantt.appendChild(grid);

  // 5. Proposal Gate 1 Counter + Next-Meeting Form
  const form = document.getElementById("meeting-form");
  const statusEl = document.getElementById("form-status");
  const gate1Count = document.getElementById("gate1-count");

  const getSaved = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const updateCount = () => { gate1Count.textContent = String(getSaved().length); };
  updateCount();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const record = {
      submittedAt: new Date().toISOString(),
      name: data.get("name"),
      contact: data.get("contact"),
      date: data.get("date"),
      clarity: data.get("clarity"),
      gap: data.get("gap"),
      focus: data.getAll("focus"),
      notes: data.get("notes")
    };
    const items = getSaved();
    items.push(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCount();
    statusEl.textContent = `Request logged locally for ${record.date}. Wire this form to Formspree/EmailJS or your backend before sending live.`;
    form.reset();
    form.querySelector('input[type="date"]').value = "2027-01-04";
  });
})();
