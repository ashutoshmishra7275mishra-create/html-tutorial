document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.getElementById("stats-container");
    const easyProgressCircle = document.getElementById("easy-progress");
    const mediumProgressCircle = document.getElementById("medium-progress");
    const hardProgressCircle = document.getElementById("hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatusContainer = document.getElementById("status-cards");

    function validateUsername(username) {
        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);
        if (!isMatching) {
            alert("Invalid Username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username) {
        try {
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;
            statsContainer.classList.add("hidden");

            // const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
            // const url = `https://leetcode-api-faisalshohag.vercel.app/${username}`;
            const url = `https://leetcode-api-faisalshohag.vercel.app/${username}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch the user details");
            }

            const data = await response.json();
            console.log("Fetched data:", data);
            displayUserData(data);
            statsContainer.classList.remove("hidden");

        } catch (error) {
            statsContainer.innerHTML = `<p style="color:red">${error.message}</p>`;
        } finally {
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    function updateProgressData(solved, total, label, circle) {
        const progressDegree = (solved / total) * 100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(data) {
        const totalEasy = data.totalEasy || 1;
        const totalMedium = data.totalMedium || 1;
        const totalHard = data.totalHard || 1;

        updateProgressData(data.easySolved, totalEasy, easyLabel, easyProgressCircle);
        updateProgressData(data.mediumSolved, totalMedium, mediumLabel, mediumProgressCircle);
        updateProgressData(data.hardSolved, totalHard, hardLabel, hardProgressCircle);

        const cardData = [
            { label: "Total Solved", value: data.totalSolved },
            { label: "Easy Solved", value: data.easySolved },
            { label: "Medium Solved", value: data.mediumSolved },
            { label: "Hard Solved", value: data.hardSolved },
            { label: "Ranking", value: data.ranking || "N/A" }
        ];

        cardStatusContainer.innerHTML = cardData.map(data => `
            <div class="card">
                <h4>${data.label}</h4>
                <p>${data.value}</p>
            </div>
        `).join("");
    }

    searchButton.addEventListener('click', function () {
        const username = usernameInput.value.trim();
        if (validateUsername(username)) {
            fetchUserDetails(username);
        }
    });
});
