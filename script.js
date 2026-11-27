
"use strict";

/* EMERGENCYLINK — DEMONSTRATION ENGINE */

const $ = (selector) => document.querySelector(selector);
// SUPABASE DATABASE CONNECTION
const db = window.supabase.createClient(
  https://dkvyyulcgceilitmzrlu.supabase.co,
  sb_publishable_x3M50WWBOjucJPDR_cnPLQ_wByYMuvZ
);

console.log("EmergencyLink database client initialized!");
const titles = {
  dashboard: "Overview",
  report: "Report Emergency",
  incidents: "Incident Management",
  helpers: "Helper Network",
  responders: "Responder Management",
  map: "Emergency Map",
  resources: "Resources & Shelters",
  requests: "Resource Requests",
  missing: "Missing Persons",
  routes: "Safe Routes",
  assistant: "AI Assistant",
  analytics: "Analytics",
  simulator: "Emergency Simulator"
};

let incidents = [
  {id:"EL-1001",title:"Medical Assistance",category:"Medical",location:"Zone A",priority:"High",status:"Active",affected:4},
  {id:"EL-1002",title:"Water Leakage",category:"Infrastructure",location:"Zone B",priority:"Medium",status:"Under Review",affected:12},
  {id:"EL-1003",title:"Road Obstruction",category:"Road Hazard",location:"Zone C",priority:"Low",status:"Active",affected:3},
  {id:"EL-1004",title:"Weather Alert",category:"Flooding",location:"Zone D",priority:"High",status:"Resolved",affected:20}
];

let helpers = [
  {name:"Alex Morgan",skill:"First Aid",status:"Available"},
  {name:"Sam Taylor",skill:"Logistics",status:"Available"},
  {name:"Jordan Lee",skill:"Communication",status:"Assigned"},
  {name:"Casey Smith",skill:"Coordination",status:"Available"}
];

let responders = [
  {name:"Medical Unit 01",type:"Medical",status:"Available"},
  {name:"Rescue Unit 02",type:"Rescue",status:"Assigned"},
  {name:"Support Unit 03",type:"Support",status:"Available"}
];

let resources = [
  {name:"First Aid Kits",quantity:25,type:"Medical"},
  {name:"Drinking Water",quantity:100,type:"Supplies"},
  {name:"Emergency Blankets",quantity:40,type:"Shelter"}
];

let requests = [
  {name:"First Aid Supplies",quantity:10,status:"Pending"},
  {name:"Drinking Water",quantity:30,status:"Fulfilled"}
];

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* NAVIGATION */

function navigate(page) {
  if (!titles[page]) return;

  document.querySelectorAll(".page").forEach(section => {
    section.classList.toggle("active", section.id === page);
  });

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  $("#pageTitle").textContent = titles[page];
  $("#sidebar").classList.remove("open");

  if (page === "incidents") renderIncidents();
  if (page === "helpers") renderHelpers();
  if (page === "responders") renderResponders();
  if (page === "resources") renderResources();
  if (page === "requests") renderRequests();
  if (page === "analytics") renderAnalytics();
}

$("#navigation").addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) navigate(button.dataset.page);
});

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.page));
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-go]");
  if (button) navigate(button.dataset.go);
});

$("#menuToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

/* DASHBOARD */

function renderDashboard() {
  const active = incidents.filter(i => i.status === "Active").length;
  const affected = incidents.reduce((sum, i) => sum + i.affected, 0);

  $("#activeCount").textContent = active.toString().padStart(2,"0");
  $("#affectedCount").textContent = affected;
  $("#helperCount").textContent = helpers.filter(h => h.status === "Available").length;
  $("#resolvedCount").textContent = incidents.filter(i => i.status === "Resolved").length;

  $("#priorityList").innerHTML = incidents
    .filter(i => i.status !== "Resolved")
    .map(i => `
      <div class="record">
        <div><strong>${escapeHTML(i.title)}</strong><small>${escapeHTML(i.location)} · ${escapeHTML(i.id)}</small></div>
        <span class="priority ${i.priority.toLowerCase()}">${escapeHTML(i.priority)}</span>
      </div>
    `).join("") || "<p>No active demo incidents.</p>";

  $("#activityList").innerHTML = `
    <div class="record"><strong>Demo network initialized</strong><small>System started</small></div>
    <div class="record"><strong>${incidents.length} sample incidents loaded</strong><small>Demonstration data</small></div>
    <div class="record"><strong>${helpers.length} sample helpers loaded</strong><small>Demonstration data</small></div>
  `;

  $("#readiness").innerHTML = `
    <p>Sample helper availability</p>
    <h2>${helpers.filter(h => h.status === "Available").length} / ${helpers.length}</h2>
    <p>This is illustrative availability, not a real response network.</p>
  `;
}

/* INCIDENTS */

function renderIncidents(search = "") {
  const filtered = incidents.filter(i =>
    Object.values(i).some(value =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  $("#incidentTable").innerHTML = filtered.map(i => `
    <tr>
      <td>${escapeHTML(i.id)}</td>
      <td>${escapeHTML(i.title)}</td>
      <td>${escapeHTML(i.category)}</td>
      <td>${escapeHTML(i.location)}</td>
      <td><span class="priority ${i.priority.toLowerCase()}">${escapeHTML(i.priority)}</span></td>
      <td>${escapeHTML(i.status)}</td>
      <td><button class="small-button" data-resolve="${escapeHTML(i.id)}">Resolve</button></td>
    </tr>
  `).join("") || `<tr><td colspan="7">No matching incidents.</td></tr>`;
}

$("#incidentSearch").addEventListener("input", event => {
  renderIncidents(event.target.value);
});

$("#incidentTable").addEventListener("click", event => {
  const button = event.target.closest("[data-resolve]");
  if (!button) return;

  const incident = incidents.find(i => i.id === button.dataset.resolve);
  if (incident && incident.status !== "Resolved") {
    incident.status = "Resolved";
    renderIncidents($("#incidentSearch").value);
    renderDashboard();
    notify("Demo incident marked as resolved.");
  }
});

/* REPORTING */

$("#reportForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = new FormData(event.target);
  const title = form.get("title").trim();
  const category = form.get("category");
  const location = form.get("location").trim();
  const description = form.get("description").trim();
  const affected = Math.max(0, Number(form.get("affected")) || 0);

  if (!title || !category || !location || !description) {
    notify("Please complete the required fields.");
    return;
  }

  const text = `${title} ${category} ${description}`.toLowerCase();
  const priority = /fire|flood|injur|medical|trapped/.test(text)
    ? "High"
    : /damage|blocked|leak/.test(text) ? "Medium" : "Low";

  const incident = {
    id: "EL-" + (1001 + incidents.length),
    title,
    category,
    location,
    priority,
    status: "Under Review",
    affected
  };

  incidents.unshift(incident);

  $("#triagePreview").innerHTML = `
    <h3>Demo Assessment</h3>
    <p><strong>Incident:</strong> ${escapeHTML(title)}</p>
    <p><strong>Suggested priority:</strong> ${priority}</p>
    <p><strong>Reference:</strong> ${escapeHTML(incident.id)}</p>
    <p>This is a basic keyword-based demonstration, not an AI diagnosis or emergency triage decision. Human review is required.</p>
  `;

  event.target.reset();
  renderDashboard();
  notify("Demo report created: " + incident.id);
});

/* HELPERS */

function renderHelpers() {
  $("#helperDirectory").innerHTML = helpers.map((h,index) => `
    <div class="record">
      <div><strong>${escapeHTML(h.name)}</strong><small>${escapeHTML(h.skill)}</small></div>
      <span>${escapeHTML(h.status)}</span>
      <button class="small-button" data-helper="${index}">Toggle</button>
    </div>
  `).join("");
}

$("#helperDirectory").addEventListener("click", event => {
  const button = event.target.closest("[data-helper]");
  if (!button) return;
  const helper = helpers[Number(button.dataset.helper)];
  helper.status = helper.status === "Available" ? "Assigned" : "Available";
  renderHelpers();
  renderDashboard();
});

$("#addHelper").addEventListener("click", () => {
  const name = prompt("Enter a fictional demo helper name:");
  if (!name || !name.trim()) return;
  helpers.push({name:name.trim(),skill:"General Support",status:"Available"});
  renderHelpers();
  renderDashboard();
  notify("Demo helper added.");
});

/* RESPONDERS */

function renderResponders() {
  $("#responderDirectory").innerHTML = responders.map(r => `
    <div class="record">
      <div><strong>${escapeHTML(r.name)}</strong><small>${escapeHTML(r.type)}</small></div>
      <span>${escapeHTML(r.status)}</span>
    </div>
  `).join("");
}

/* RESOURCES */

function renderResources() {
  $("#resourceDirectory").innerHTML = resources.map(r => `
    <div class="record">
      <div><strong>${escapeHTML(r.name)}</strong><small>${escapeHTML(r.type)}</small></div>
      <span>Quantity: ${r.quantity}</span>
    </div>
  `).join("");
}

$("#addResource").addEventListener("click", () => {
  const name = prompt("Enter a fictional resource name:");
  if (!name || !name.trim()) return;
  const quantity = Number(prompt("Enter quantity:"));
  if (!Number.isFinite(quantity) || quantity < 0) {
    notify("Enter a valid quantity.");
    return;
  }
  resources.push({name:name.trim(),quantity,type:"Other"});
  renderResources();
  notify("Demo resource added.");
});

/* REQUESTS */

function renderRequests() {
  $("#requestDirectory").innerHTML = requests.map(r => `
    <div class="record">
      <div><strong>${escapeHTML(r.name)}</strong><small>Quantity: ${r.quantity}</small></div>
      <span>${escapeHTML(r.status)}</span>
    </div>
  `).join("");
}

/* MISSING PERSONS */

$("#missingDirectory").innerHTML = `
  <div class="record">
    <div><strong>Demo Case MP-001</strong><small>Fictional sample record</small></div>
    <span>Under Review</span>
  </div>
  <p>No real personal information is stored in this prototype.</p>
`;

/* ROUTE DEMO */

$("#routeForm").addEventListener("submit", event => {
  event.preventDefault();
  $("#routeResult").innerHTML = `
    <div class="demo-banner">
      <strong>Route preview unavailable</strong>
      <p>This is a UI demonstration only. It cannot calculate or verify a safe real-world route.</p>
    </div>
  `;
});

/* ASSISTANT DEMO */

$("#chatForm").addEventListener("submit", event => {
  event.preventDefault();

  const input = $("#chatInput");
  const question = input.value.trim().toLowerCase();
  if (!question) return;

  let answer = "I can answer basic questions about this demonstration platform.";

  if (question.includes("incident")) {
    answer = `There are ${incidents.length} sample incidents, including ${incidents.filter(i => i.status === "Active").length} active incidents.`;
  } else if (question.includes("helper")) {
    answer = `There are ${helpers.filter(h => h.status === "Available").length} available sample helpers.`;
  } else if (question.includes("resource")) {
    answer = `There are ${resources.length} sample resource records.`;
  } else if (question.includes("hello") || question.includes("hi")) {
    answer = "Hello! Welcome to the EmergencyLink demonstration.";
  }

  const messages = $("#chatMessages");
  messages.insertAdjacentHTML("beforeend", `
    <p><strong>You:</strong> ${escapeHTML(input.value)}</p>
    <p><strong>Assistant:</strong> ${escapeHTML(answer)}</p>
  `);

  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});

/* ANALYTICS */

function renderAnalytics() {
  $("#analyticsTotal").textContent = incidents.length;
  $("#analyticsActive").textContent = incidents.filter(i => i.status === "Active").length;

  const categories = [...new Set(incidents.map(i => i.category))];

  $("#analyticsBreakdown").innerHTML = `
    <h3>Incident Categories</h3>
    ${categories.map(category => {
      const count = incidents.filter(i => i.category === category).length;
      return `<div class="record"><strong>${escapeHTML(category)}</strong><span>${count}</span></div>`;
    }).join("")}
  `;
}

/* SCENARIO SIMULATOR */

$("#runSimulation").addEventListener("click", () => {
  const scenario = $("#scenario").value;
  const scenarios = {
    Flood: "Explore fictional evacuation coordination, shelter capacity and supply requirements.",
    Fire: "Explore fictional incident reporting, communication and resource coordination.",
    Cyclone: "Explore fictional preparedness, shelter planning and supply distribution.",
    Earthquake: "Explore fictional infrastructure assessment and coordination challenges."
  };

  $("#simulationResult").innerHTML = `
    <div class="demo-banner">
      <strong>${scenario} Scenario</strong>
      <p>${scenarios[scenario]}</p>
      <p>This is a conceptual exercise, not a real prediction.</p>
    </div>
  `;
});

/* INITIALIZE */

renderDashboard();
renderIncidents();
renderHelpers();
renderResponders();
renderResources();
renderRequests();
renderAnalytics();

console.log("EmergencyLink demonstration initialized.");
