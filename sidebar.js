const GOOGLE_SHEET_API = "YOUR_WEB_APP_URL_HERE";

(async () => {
    const currentDomain = window.location.hostname;

    try {
        const res = await fetch(`${GOOGLE_SHEET_API}?link=${currentDomain}`);
        const data = await res.json();

        if (data.username && data.password) {
            const toggle = document.createElement("div");
            toggle.id = "client-toggle";
            toggle.textContent = "🔐";
            document.body.appendChild(toggle);

            const sidebar = document.createElement("div");
            sidebar.id = "client-sidebar";
            sidebar.innerHTML = `
            <h3>Client Details</h3>
            <p><strong>User</strong><span>${data.username}</span><button>Copy</button></p>
            <p><strong>Pass</strong><span>${data.password}</span><button>Copy</button></p>
            <p><strong>Status</strong><span id="client-status">${data.status || "—"}</span></p>
            <p><strong>Notes</strong></p>
            <div id="client-notes">${data.notes || "No notes yet."}</div>
            `;
            document.body.appendChild(sidebar);

            // Determine status color
            const statusSpan = document.getElementById("client-status");
            const statusText = (data.status || "").toLowerCase();
            if (statusText.includes("live")) statusSpan.classList.add("status-live");
            else if (statusText.includes("pending")) statusSpan.classList.add("status-pending");
            else if (statusText.includes("not working") || statusText.includes("down")) statusSpan.classList.add("status-broken");
            else statusSpan.classList.add("status-unknown");

            toggle.addEventListener("click", () => {
                sidebar.classList.toggle("active");
            });

            const buttons = sidebar.querySelectorAll("button");
            buttons[0].onclick = () => navigator.clipboard.writeText(data.username);
            buttons[1].onclick = () => navigator.clipboard.writeText(data.password);
        }
    } catch (err) {
        console.error("Error fetching credentials", err);
    }
})();