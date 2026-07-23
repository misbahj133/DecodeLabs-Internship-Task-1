const API_URL = 'http://localhost:3000/users';

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const appNav = document.querySelector(".app-nav");
    const sidebarItems = document.querySelectorAll(".sidebar-item");

    if (menuToggle && appNav) {
        menuToggle.addEventListener("click", () => {
            appNav.classList.toggle("nav-open");
            if (appNav.classList.contains("nav-open")) {
                menuToggle.textContent = "x";
            } else {
                menuToggle.textContent = "≡";
            }
        });
    }

    sidebarItems.forEach(item => {
        item.addEventListener("click", () => {
            
            sidebarItems.forEach(el => el.classList.remove("active"));
            item.classList.add("active");
        });
    });

    fetchAndDisplayUsers();
});
async function fetchAndDisplayUsers() {
    const userContainer = document.getElementById('user-list-container');
    if (!userContainer) return;

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        
        const payload = await response.json();
        userContainer.innerHTML = ''; 

        payload.data.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'user-badge-card';
            userCard.innerHTML = `
                <div class="user-avatar">👤</div>
                <div class="user-details">
                    <h3 style="margin: 0 0 5px 0; color: #333;">${user.first_name}</h3>
                    <span class="user-role-pill ${user.role}" style="font-size: 0.8rem; font-weight: bold; text-transform: uppercase; padding: 2px 8px; border-radius: 20px; background: ${user.role === 'admin' ? '#ffebeb' : '#e6f4ea'}; color: ${user.role === 'admin' ? '#d9534f' : '#1e7e34'};">${user.role}</span>
                </div>
            `;
            userContainer.appendChild(userCard);
        });

    } catch (error) {
        console.error('API Handshake Error:', error);
        userContainer.innerHTML = `
            <div class="api-error-banner" style="color: #c92a2a; background: #fff5f5; border: 1px solid #ffc9c9; padding: 1rem; border-radius: 6px; text-align: center; width: 100%;">
                ⚠️ Connection offline. Please ensure your backend engine is running on port 3000.
            </div>
        `;
    }
}
