const message = document.getElementById("message");
const signInBtn = document.getElementById("signInBtn");

async function loadCsrfToken() {
    try {
        const response = await fetch("/csrf");

        if (!response.ok) {
            throw new Error("Unable to load security token");
        }

        const csrf = await response.json();

        const tokenInput = document.getElementById("csrfToken");
        tokenInput.name = csrf.parameterName;
        tokenInput.value = csrf.token;

        signInBtn.disabled = false;

    } catch (error) {
        message.textContent = "Security initialization failed. Refresh the page.";
    }
}

const params = new URLSearchParams(window.location.search);

if (params.has("error")) {
    message.textContent = "Invalid username or password.";
    message.style.color = "#f87171";
}

if (params.has("logout")) {
    message.textContent = "You have logged out successfully.";
    message.style.color = "#22c55e";
}

loadCsrfToken();