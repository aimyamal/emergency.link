
/* =====================================================
   EMERGENCYLINK
   Frontend Application Engine
   Version 1.0 — Demo Foundation
===================================================== */

"use strict";

/* =====================================================
   1. APPLICATION STATE
===================================================== */

const EmergencyLink = {
    version: "1.0.0",

    state: {
        currentPage: "dashboard",
        sidebarOpen: false,
        lightMode: false,
        offlineMode: false,
        incidents: [],
        helpers: [],
        responders: [],
        resources: [],
        requests: [],
        missingPersons: [],
        notifications: []
    }
};


/* =====================================================
   2. DEMONSTRATION DATA
   All records below are fictional.
===================================================== */

const demoData = {
    incidents: [
        {
            id: "EL-1001",
            title: "Road obstruction",
            category: "Infrastructure",
            location: "Demo Zone A",
            severity: "Medium",
            status: "Under Review",
            affected: 3,
            time: "10:35 AM"
        },
        {
            id: "EL-1002",
            title: "Medical assistance requested",
            category: "Medical",
            location: "Demo Zone B",
            severity: "High",
            status: "Assigned",
            affected: 1,
            time: "11:10 AM"
        },
        {
            id: "EL-1003",
            title: "Water supply disruption",
            category: "Utilities",
            location: "Demo Zone C",
            severity: "Low",
            status: "Resolved",
            affected: 12,
            time: "12:20 PM"
        }
    ],

    helpers: [
        {
            name: "Alex Morgan",
            skill: "First Aid",
            location: "Demo Zone A",
            availability: "Available"
        },
        {
            name: "Sam Taylor",
            skill: "Logistics",
            location: "Demo Zone B",
            availability: "Available"
        },
        {
            name: "Jordan Lee",
            skill: "Communication",
            location: "Demo Zone C",
            availability: "Unavailable"
        }
    ],

    responders: [
        {
            name: "Medical Unit 01",
            type: "Medical",
            status: "Available"
        },
        {
            name: "Support Unit 02",
            type: "Support",
            status: "On Assignment"
        }
    ],

    resources: [
        {
            name: "First Aid Kits",
            category: "Medical",
            quantity: 25,
            location: "Demo Resource Hub"
        },
        {
            name: "Drinking Water",
            category: "Water",
            quantity: 100,
            location: "Demo Resource Hub"
        },
        {
            name: "Emergency Blankets",
            category: "Equipment",
            quantity: 40,
            location: "Demo Resource Hub"
        }
    ]
};

EmergencyLink.state.incidents = structuredClone(demoData.incidents);
EmergencyLink.state.helpers = structuredClone(demoData.helpers);
EmergencyLink.state.responders = structuredClone(demoData.responders);
EmergencyLink.state.resources = structuredClone(demoData.resources);


/* =====================================================
   3. DOM UTILITIES
===================================================== */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function toast(message, type = "info") {
    const container = $(".toast-container");

    if (!container) {
        console.log(`[EmergencyLink] ${message}`);
        return;
    }

    const item = document.createElement("div");
    item.className = "toast";
    item.dataset.type = type;
    item.textContent = message;

    container.appendChild(item);

    setTimeout(() => item.remove(), 3500);
}


/* =====================================================
   4. NAVIGATION ENGINE
===================================================== */

function navigateTo(pageName) {
    const target = $(`#${CSS.escape(pageName)}`);

    if (!target || !target.classList.contains("page")) {
        console.warn("Page not found:", pageName);
        return;
    }

    EmergencyLink.state.currentPage = pageName;

    $$(".page").forEach(page => {
        page.classList.toggle("active", page === target);
    });

    $$(".nav-item[data-page]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    const title = $("#pageTitle");
    const activeNav = $(`.nav-item[data-page="${CSS.escape(pageName)}"]`);

    if (title && activeNav) {
        title.textContent = activeNav.textContent.trim();
    }

    document.body.classList.remove("sidebar-open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.addEventListener("click", event => {
    const nav = event.target.closest("[data-page]");
    const navigate = event.target.closest("[data-navigate]");
    const go = event.target.closest("[data-go]");

    if (nav) {
        navigateTo(nav.dataset.page);
        return;
    }

    if (navigate) {
        navigateTo(navigate.dataset.navigate);
        return;
    }

    if (go) {
        navigateTo(go.dataset.go);
    }
});


/* =====================================================
   5. SIDEBAR
===================================================== */

function toggleSidebar() {
    if (window.innerWidth <= 760) {
        document.body.classList.toggle("sidebar-open");
    } else {
        document.body.classList.toggle("sidebar-collapsed");
    }
}

const menuButton = $(
    "#menuToggle, #sidebarToggle, .menu-toggle"
);

menuButton?.addEventListener("click", toggleSidebar);


/* =====================================================
   6. THEME SWITCHING
===================================================== */

function toggleTheme() {
    EmergencyLink.state.lightMode =
        !EmergencyLink.state.lightMode;

    document.body.classList.toggle(
        "light-mode",
        EmergencyLink.state.lightMode
    );

    toast(
        EmergencyLink.state.lightMode
            ? "Light theme enabled"
            : "Dark theme enabled"
    );
}

$("#themeToggle")?.addEventListener("click", toggleTheme);


/* =====================================================
   7. INCIDENT INTELLIGENCE
   Transparent demo rules, NOT real AI.
===================================================== */

function assessIncident(description, category) {
    const text = `${description} ${category}`.toLowerCase();

    let severity = "Low";
    let reasons = [];

    const highKeywords = [
        "trapped",
        "collapsed",
        "unconscious",
        "multiple injured",
        "major fire",
        "severe flooding"
    ];

    const mediumKeywords = [
        "injured",
        "blocked",
        "damaged",
        "smoke",
        "power outage",
        "medical"
    ];

    if (highKeywords.some(word => text.includes(word))) {
        severity = "High";
        reasons.push("A high-priority keyword was detected.");
    } else if (mediumKeywords.some(word => text.includes(word))) {
        severity = "Medium";
        reasons.push("A possible assistance-related keyword was detected.");
    } else {
        reasons.push("No configured priority keywords were detected.");
    }

    return {
        severity,
        reasons,
        method: "Simple keyword demonstration"
    };
}


/* =====================================================
   8. INCIDENT RENDERING
===================================================== */

function renderIncidents() {
    const body = $("#incidentTableBody, #incidentsTableBody");

    if (!body) return;

    body.innerHTML = EmergencyLink.state.incidents.map(incident => `
        <tr>
            <td>${escapeHTML(incident.id)}</td>
            <td>${escapeHTML(incident.title)}</td>
            <td>${escapeHTML(incident.category)}</td>
            <td>${escapeHTML(incident.location)}</td>
            <td>
                <span class="badge badge-${incident.severity.toLowerCase()}">
                    ${escapeHTML(incident.severity)}
                </span>
            </td>
            <td>${escapeHTML(incident.status)}</td>
            <td>${escapeHTML(incident.time)}</td>
        </tr>
    `).join("");
}


/* =====================================================
   9. DASHBOARD STATISTICS
===================================================== */

function updateDashboard() {
    const incidents = EmergencyLink.state.incidents;

    const active = incidents.filter(item =>
        item.status !== "Resolved"
    );

    const critical = incidents.filter(item =>
        item.severity === "High" &&
        item.status !== "Resolved"
    );

    const affected = active.reduce(
        (total, item) => total + Number(item.affected || 0),
        0
    );

    const availableHelpers =
        EmergencyLink.state.helpers.filter(
            helper => helper.availability === "Available"
        ).length;

    const values = {
        totalIncidents: incidents.length,
        activeIncidents: active.length,
        criticalIncidents: critical.length,
        affectedPeople: affected,
        availableHelpers
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });

    // Support common alternative dashboard IDs.
    const alternatives = {
        totalIncidents: ["totalReports", "incidentCount"],
        activeIncidents: ["activeCount"],
        criticalIncidents: ["criticalCount"],
        affectedPeople: ["affectedCount"],
        availableHelpers: ["helperCount"]
    };

    Object.entries(alternatives).forEach(([key, ids]) => {
        ids.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.textContent = values[key];
        });
    });
}


/* =====================================================
   10. EMERGENCY REPORTING
===================================================== */

function setupReportForm() {
    const form = $("#reportForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const data = new FormData(form);

        const category =
            data.get("category") ||
            $("#reportCategory")?.value ||
            "General";

        const description =
            data.get("description") ||
            $("#reportDescription")?.value ||
            "";

        const location =
            data.get("location") ||
            $("#reportLocation")?.value ||
            "Not specified";

        const affected = Number(
            data.get("affected") ||
            $("#affectedCountInput")?.value ||
            1
        );

        if (!description.trim()) {
            toast("Please enter an incident description.", "error");
            return;
        }

        const assessment = assessIncident(description, category);

        const incident = {
            id: `EL-${Date.now().toString().slice(-7)}`,
            title: description.trim().slice(0, 55),
            category,
            location,
            severity: assessment.severity,
            status: "Under Review",
            affected: Math.max(0, affected),
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })
        };

        EmergencyLink.state.incidents.unshift(incident);

        renderIncidents();
        updateDashboard();

        toast(`Report ${incident.id} added to the demo dashboard.`);

        const result = $("#triageResult, #reportResult");

        if (result) {
            result.textContent =
                `Demo priority: ${assessment.severity}. ` +
                assessment.reasons.join(" ");
        }

        form.reset();
    });
}


/* =====================================================
   11. SEARCH
===================================================== */

function setupIncidentSearch() {
    const search = $("#incidentSearch, #searchIncidents");

    if (!search) return;

    search.addEventListener("input", () => {
        const query = search.value.toLowerCase();

        const rows = $$("#incidentTableBody tr, #incidentsTableBody tr");

        rows.forEach(row => {
            row.hidden = !row.textContent.toLowerCase().includes(query);
        });
    });
}


/* =====================================================
   12. HELPER DIRECTORY
===================================================== */

function renderHelpers() {
    const container = $("#helperList, #helpersList");

    if (!container) return;

    container.innerHTML = EmergencyLink.state.helpers.map(helper => `
        <div class="data-list-item">
            <div class="list-avatar">
                ${escapeHTML(helper.name.charAt(0))}
            </div>
            <div class="list-info">
                <strong>${escapeHTML(helper.name)}</strong>
                <span>
                    ${escapeHTML(helper.skill)} ·
                    ${escapeHTML(helper.location)}
                </span>
            </div>
            <span class="badge ${
                helper.availability === "Available"
                    ? "badge-low"
                    : "badge-neutral"
            }">
                ${escapeHTML(helper.availability)}
            </span>
        </div>
    `).join("");
}


/* =====================================================
   13. RESPONDER DIRECTORY
===================================================== */

function renderResponders() {
    const container = $("#responderList, #respondersList");

    if (!container) return;

    container.innerHTML = EmergencyLink.state.responders.map(responder => `
        <div class="data-list-item">
            <div class="list-avatar">R</div>
            <div class="list-info">
                <strong>${escapeHTML(responder.name)}</strong>
                <span>${escapeHTML(responder.type)}</span>
            </div>
            <span class="badge badge-medium">
                ${escapeHTML(responder.status)}
            </span>
        </div>
    `).join("");
}


/* =====================================================
   14. RESOURCE MANAGEMENT
===================================================== */

function renderResources() {
    const container = $("#resourceList, #resourcesList");

    if (!container) return;

    container.innerHTML = EmergencyLink.state.resources.map(resource => `
        <div class="data-list-item">
            <div class="list-avatar">+</div>
            <div class="list-info">
                <strong>${escapeHTML(resource.name)}</strong>
                <span>
                    ${escapeHTML(resource.category)} ·
                    ${escapeHTML(resource.location)}
                </span>
            </div>
            <span class="badge badge-low">
                ${escapeHTML(resource.quantity)}
            </span>
        </div>
    `).join("");
}


/* =====================================================
   15. RESOURCE REQUESTS
===================================================== */

function setupResourceRequest() {
    const form = $("#resourceRequestForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const data = new FormData(form);

        const request = {
            id: `REQ-${Date.now().toString().slice(-6)}`,
            item: data.get("resource") || "Unspecified resource",
            quantity: Number(data.get("quantity") || 1),
            status: "Pending"
        };

        EmergencyLink.state.requests.push(request);

        toast(`Request ${request.id} created in demo mode.`);
        form.reset();
    });
}


/* =====================================================
   16. AI ASSISTANT — DEMO VERSION
   Keyword-based replies, not a real AI model.
===================================================== */

function assistantReply(question) {
    const q = question.toLowerCase();

    if (q.includes("incident") || q.includes("emergency")) {
        return `The demonstration system currently contains ${
            EmergencyLink.state.incidents.length
        } incident records. Check Incident Management for details.`;
    }

    if (q.includes("helper") || q.includes("volunteer")) {
        const count = EmergencyLink.state.helpers.filter(
            helper => helper.availability === "Available"
        ).length;

        return `There are ${count} helpers marked available in the demonstration data.`;
    }

    if (q.includes("resource")) {
        return `There are ${EmergencyLink.state.resources.length} resource entries in the demo inventory.`;
    }

    if (q.includes("critical") || q.includes("high priority")) {
        const count = EmergencyLink.state.incidents.filter(
            incident =>
                incident.severity === "High" &&
                incident.status !== "Resolved"
        ).length;

        return `There are ${count} active high-priority demo incidents.`;
    }

    return "I can answer basic questions about demo incidents, helpers, resources and high-priority records. This assistant currently uses predefined rules, not a live AI model.";
}

function setupAssistant() {
    const form = $("#assistantForm, #chatForm");
    const input = $("#assistantInput, #chatInput");
    const chat = $("#chatMessages, #chatBox");

    if (!form || !input || !chat) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const question = input.value.trim();

        if (!question) return;

        const userMessage = document.createElement("div");
        userMessage.className = "chat-message user";
        userMessage.textContent = question;

        chat.appendChild(userMessage);

        const reply = document.createElement("div");
        reply.className = "chat-message bot";
        reply.textContent = assistantReply(question);

        chat.appendChild(reply);

        input.value = "";
        chat.scrollTop = chat.scrollHeight;
    });
}


/* =====================================================
   17. ROUTE PLANNER
===================================================== */

function setupRoutePlanner() {
    const form = $("#routeForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const result = $("#routeResult");

        if (result) {
            result.textContent =
                "Route planning is not connected yet. " +
                A real map provider and routing service are required.";
        } else {
            toast("Real route calculation has not been integrated yet.");
        }
    });
}


/* =====================================================
   18. WHAT-IF SIMULATOR
===================================================== */

function setupSimulator() {
    const form = $("#simulationForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const scenario =
            $("#scenarioType")?.value ||
            "General scenario";

        const result = $("#simulationResult");

        if (result) {
            result.textContent =
                `Illustrative scenario: ${scenario}. ` +
                "This is a demonstration only, not a forecast or real-world prediction.";
        }
    });
}


/* =====================================================
   19. OFFLINE DEMONSTRATION
===================================================== */

function toggleOfflineMode() {
    EmergencyLink.state.offlineMode =
        !EmergencyLink.state.offlineMode;

    const status = EmergencyLink.state.offlineMode
        ? "Offline demonstration enabled"
        : "Offline demonstration disabled";

    toast(status);

    const label = $("#offlineStatus");

    if (label) {
        label.textContent = EmergencyLink.state.offlineMode
            ? "Offline Demo"
            : "Online Demo";
    }
}

$("#offlineToggle")?.addEventListener("click", toggleOfflineMode);


/* =====================================================
   20. NOTIFICATIONS
===================================================== */

function addNotification(message) {
    EmergencyLink.state.notifications.unshift({
        message,
        time: new Date().toLocaleTimeString()
    });

    toast(message);
}

$("#notificationButton, #notificationBtn")?.addEventListener(
    "click",
    () => {
        const notifications = EmergencyLink.state.notifications;

        toast(
            notifications.length
                ? `${notifications.length} demo notification(s) recorded.`
                : "No new notifications."
        );
    }
);


/* =====================================================
   21. RESET DEMONSTRATION
===================================================== */

function resetDemo() {
    const confirmed = window.confirm(
        "Reset all demonstration records to their original state?"
    );

    if (!confirmed) return;

    EmergencyLink.state.incidents = structuredClone(demoData.incidents);
    EmergencyLink.state.helpers = structuredClone(demoData.helpers);
    EmergencyLink.state.responders = structuredClone(demoData.responders);
    EmergencyLink.state.resources = structuredClone(demoData.resources);
    EmergencyLink.state.requests = [];
    EmergencyLink.state.missingPersons = [];
    EmergencyLink.state.notifications = [];

    renderAll();
    toast("Demonstration data has been reset.");
}

$("#resetDemo, #resetDemoButton")?.addEventListener(
    "click",
    resetDemo
);


/* =====================================================
   22. GLOBAL RENDERING
===================================================== */

function renderAll() {
    renderIncidents();
    renderHelpers();
    renderResponders();
    renderResources();
    updateDashboard();
}


/* =====================================================
   23. INITIALISE APPLICATION
===================================================== */

function initialiseEmergencyLink() {
    renderAll();

    setupReportForm();
    setupIncidentSearch();
    setupResourceRequest();
    setupAssistant();
    setupRoutePlanner();
    setupSimulator();

    navigateTo("dashboard");

    console.log(
        "%cEMERGENCYLINK INITIALISED",
        "color:#48a9ff;font-size:16px;font-weight:bold;"
    );

    console.log("Version:", EmergencyLink.version);
    console.log("Mode: Frontend demonstration");
}

initialiseEmergencyLink();
