const container = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

function fetchUsers() {
    container.innerHTML = "Loading users...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(users => {
            container.innerHTML = "";

            users.forEach(user => {
                const card = document.createElement("div");
                card.classList.add("user-card");

                card.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong><br>
                        ${user.address.street}, 
                        ${user.address.city}
                    </p>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => {
            container.innerHTML = `
                <p class="error">⚠️ Failed to load users. Check your internet connection.</p>
            `;
            console.error("Fetch error:", error);
        });
}

// 🔹 Reload button
reloadBtn.addEventListener("click", fetchUsers);

// 🔹 Load users on page start
fetchUsers();