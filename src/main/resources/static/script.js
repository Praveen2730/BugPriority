
const API_URL = "/api/bugs";
async function secureFetch(url, options = {}) {
    const method = (options.method || "GET").toUpperCase();
    const headers = new Headers(options.headers || {});

    if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
        const response = await fetch("/csrf");

        if (!response.ok) {
            throw new Error("Unable to obtain CSRF token");
        }

        const csrf = await response.json();
        headers.set(csrf.headerName, csrf.token);
    }

    return fetch(url, {
        ...options,
        headers
    });
}
const bugForm = document.getElementById("bugForm");
const bugList = document.getElementById("bugList");

// Load bugs from backend
async function loadBugs() {
    try {
        const response = await secureFetch(API_URL);
        if (!response.ok) {
            throw new Error("Unable to load bugs");
        }

        const bugs = await response.json();
        updateCharts(bugs);

        bugs.sort((a, b) =>
            b.priorityScore - a.priorityScore
        );


        updateDashboard(bugs);
        allBugs = bugs;
        applyFilters();

    } catch (error) {
        bugList.textContent = error.message;
    }
}

// Update dashboard statistics
function updateDashboard(bugs) {
    document.getElementById("totalBugs").textContent =
        bugs.length;

    document.getElementById("criticalBugs").textContent =
        bugs.filter(b => b.priorityLevel === "CRITICAL").length;

    document.getElementById("progressBugs").textContent =
        bugs.filter(b => b.status === "IN_PROGRESS").length;

    document.getElementById("resolvedBugs").textContent =
        bugs.filter(b => b.status === "RESOLVED").length;
}

// Display bugs
function displayBugs(bugs) {
    bugList.replaceChildren();

    if (bugs.length === 0) {
        bugList.textContent = "No bugs reported yet.";
        return;
    }

    bugs.forEach(bug => {
        const card = document.createElement("div");
        card.className = "bug-card";

        const title = document.createElement("h3");
        title.textContent = bug.title;

        const description = document.createElement("p");
        description.textContent = bug.description;

        const priority = document.createElement("span");
        priority.className = "priority " + bug.priorityLevel;
        priority.textContent = bug.priorityLevel;

        const score = document.createElement("p");
        score.textContent = "Priority Score: " + bug.priorityScore;

        const status = document.createElement("select");
        status.className = "status-select";

        ["OPEN", "IN_PROGRESS", "RESOLVED"].forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value.replaceAll("_", " ");
            status.appendChild(option);
        });

        status.value = bug.status;

        status.addEventListener("change", () => {
            updateBugStatus(bug.id, status.value);
        });
        const editButton = document.createElement("button");
        editButton.textContent = "Edit Bug";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editBug(bug);
        });
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Bug";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteBug(bug.id);
        });

        card.append(
            title,
            description,
            priority,
            score,
            status,
            editButton,
            deleteButton
        );

        bugList.appendChild(card);
    });
}

// Submit a new bug
bugForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const bug = {
        title: document.getElementById("title").value.trim(),

        description: document.getElementById("description").value.trim(),

        severity: Number(document.getElementById("severity").value),

        businessImpact: Number(document.getElementById("businessImpact").value),

        frequency: Number(document.getElementById("frequency").value),

        usersAffected: Number(document.getElementById("usersAffected").value),

        securityImpact: Number(document.getElementById("securityImpact").value),

        workaroundAvailable:
        document.getElementById("workaroundAvailable").checked
    };

    try {
        const response = await secureFetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bug)
        });

        if (!response.ok) {
            throw new Error("Bug submission failed. Check your inputs.");
        }

        alert("Bug submitted successfully!");

        bugForm.reset();
        await loadBugs();

    } catch (error) {
        alert(error.message);
    }
});

// Delete a bug
async function deleteBug(id) {
    if (!confirm("Are you sure you want to delete this bug?")) {
        return;
    }

    try {
        const response = await secureFetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete bug");
        }

        await loadBugs();

    } catch (error) {
        alert(error.message);
    }
}

// Load bugs when website opens
loadBugs();
async function updateBugStatus(id, status) {
    try {
        const response = await secureFetch(
            `/api/bugs/${id}/status?status=${encodeURIComponent(status)}`,
            {
                method: "PATCH"
            }
        );

        if (!response.ok) {
            throw new Error("Status update failed");
        }

        window.location.reload();

    } catch (error) {
        alert("Unable to update bug status");
        window.location.reload();
    }
}

var allBugs = [];

function applyFilters() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const priority = document.getElementById("priorityFilter").value;
    const status = document.getElementById("statusFilter").value;

    const filteredBugs = allBugs.filter(bug => {
        return bug.title.toLowerCase().includes(search)
            && (!priority || bug.priorityLevel === priority)
            && (!status || bug.status === status);
    });

    displayBugs(filteredBugs);
}

document.getElementById("searchInput")
    .addEventListener("input", applyFilters);

document.getElementById("priorityFilter")
    .addEventListener("change", applyFilters);

document.getElementById("statusFilter")
    .addEventListener("change", applyFilters);


async function editBug(bug) {
    const updatedBug = { ...bug };

    const title = prompt("Edit bug title:", bug.title);
    if (title === null) return;
    updatedBug.title = title.trim();

    const description = prompt(
        "Edit description:", bug.description
    );
    if (description === null) return;
    updatedBug.description = description.trim();

    if (!updatedBug.title || !updatedBug.description) {
        alert("Title and description are required");
        return;
    }

    const fields = [
        "severity",
        "businessImpact",
        "frequency",
        "usersAffected",
        "securityImpact"
    ];

    for (const field of fields) {
        const value = prompt(
            `Enter ${field} (1-5):`, bug[field]
        );

        if (value === null) return;

        const number = Number(value);

        if (!Number.isInteger(number) ||
            number < 1 || number > 5) {
            alert("Please enter a number from 1 to 5");
            return;
        }

        updatedBug[field] = number;
    }

    updatedBug.workaroundAvailable =
        confirm("Is a workaround available?");

    try {
        const response = await secureFetch(
            `${API_URL}/${bug.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedBug)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to update bug");
        }

        alert("Bug updated successfully!");
        await loadBugs();

    } catch (error) {
        alert(error.message);
    }
}
document.getElementById("logoutBtn").addEventListener("click", async function () {
    try {
        const response = await secureFetch("/logout", {
            method: "POST"
        });

        if (response.ok) {
            window.location.href = "/login.html?logout";
        } else {
            alert("Logout failed");
        }
    } catch (error) {
        alert("Unable to logout");
    }
});
// Dashboard Analytics

function updateCharts(bugs) {

    if (typeof Chart === "undefined") {
        console.warn("Chart.js is not loaded");
        return;
    }

    try {
        const priorities = {};
        const statuses = {};
        const trends = {};

        bugs.forEach(bug => {

            const priority = bug.priorityLevel || "Unknown";
            const status = bug.status || "Unknown";

            priorities[priority] =
                (priorities[priority] || 0) + 1;

            statuses[status] =
                (statuses[status] || 0) + 1;

            if (bug.createdAt) {
                const date = String(bug.createdAt).substring(0, 10);
                trends[date] = (trends[date] || 0) + 1;
            }
        });

        const dates = Object.keys(trends).sort();

        drawChart(
            "priorityChart",
            "doughnut",
            Object.keys(priorities),
            Object.values(priorities),
            Object.keys(priorities).map(priority => ({
                CRITICAL: "#ef4444",
                HIGH: "#f97316",
                MEDIUM: "#eab308",
                LOW: "#22c55e"
            }[priority] || "#94a3b8"))
        );

        drawChart(
            "statusChart",
            "bar",
            Object.keys(statuses),
            Object.values(statuses),
            Object.keys(statuses).map(status => ({
                OPEN: "#ef4444",
                IN_PROGRESS: "#f59e0b",
                RESOLVED: "#22c55e"
            }[status] || "#94a3b8"))
        );

        drawChart(
            "trendChart",
            "line",
            dates,
            dates.map(date => trends[date]),
            "#818cf8"
        );

    } catch (error) {
        console.error("Analytics error:", error);
    }
}

function drawChart(id, type, labels, values, colors) {

    const canvas = document.getElementById(id);

    if (!canvas) return;

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    new Chart(canvas, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                label: "Bugs",
                data: values,
                backgroundColor: colors,
                borderColor: type === "line"
                    ? "#818cf8"
                    : "#1e293b",
                borderWidth: 2,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: type === "doughnut",
                    labels: {
                        color: "#e2e8f0"
                    }
                }
            },
            scales: type === "doughnut" ? {} : {
                x: {
                    ticks: { color: "#94a3b8" },
                    grid: { color: "#334155" }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#94a3b8",
                        precision: 0
                    },
                    grid: { color: "#334155" }
                }
            }
        }
    });
}
// Export Bug Report as CSV

document.getElementById("exportBtn")
    .addEventListener("click", async function () {

        try {
            const response = await secureFetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to download report");
            }

            const bugs = await response.json();

            if (bugs.length === 0) {
                alert("No bugs available to export");
                return;
            }

            const headers = [
                "ID",
                "Title",
                "Description",
                "Severity",
                "Business Impact",
                "Frequency",
                "Priority Score",
                "Priority Level",
                "Status",
                "Created At"
            ];

            function escapeCSV(value) {
                let text = String(value ?? "");

                if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {
                    text = "'" + text;
                }

                return '"' + text.replace(/"/g, '""') + '"';
            }

            const rows = bugs.map(bug => [
                bug.id,
                bug.title,
                bug.description,
                bug.severity,
                bug.businessImpact,
                bug.frequency,
                bug.priorityScore,
                bug.priorityLevel,
                bug.status,
                bug.createdAt
            ].map(escapeCSV).join(","));

            const csv = [
                headers.join(","),
                ...rows
            ].join("\r\n");

            const blob = new Blob(["\uFEFF", csv], {
                type: "text/csv;charset=utf-8;"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "BugPriority_Report.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

        } catch (error) {
            console.error(error);
            alert("Failed to download bug report");
        }
    });