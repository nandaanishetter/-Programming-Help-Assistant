
document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const user = {
        username,
        password
    };

    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);

            // Save username in browser
            localStorage.setItem("username", username);

            // Go to dashboard
            window.location.href = "dashboard.html";
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error(error);
        alert("Server error!");
    }
});