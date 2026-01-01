document.addEventListener('DOMContentLoaded', async function () {
    const username = 'sujalgawas';
    const grid = document.getElementById('repo-grid');

    console.log("🎮 Initializing Neural Link to GitHub...");

    async function fetchGitHubData() {
        try {
            // 1. Fetch Profile Stats (Repos/Followers)
            const profileRes = await fetch(`https://api.github.com/users/${username}`);
            if (profileRes.ok) {
                const data = await profileRes.json();
                document.getElementById('repo-count').innerText = data.public_repos.toString().padStart(2, '0');
                document.getElementById('follower-count').innerText = data.followers.toString().padStart(2, '0');
            }

            // 2. Fetch Pull Requests (Open Source Contributions)
            // Note: We use the 'issues' endpoint to find PRs authored by you in any public repo
            const prResponse = await fetch(`https://api.github.com/search/issues?q=author:${username}+type:pr+is:public&per_page=6`);

            if (!prResponse.ok) throw new Error("GitHub Rate Limit or API Error");

            const prData = await prResponse.json();

            if (prData.items.length > 0) {
                renderCards(prData.items, true);
            } else {
                console.warn("No PRs found, falling back to owned repositories.");
                fetchFallbackRepos();
            }

        } catch (error) {
            console.error("📡 Connection Lost:", error);
            fetchFallbackRepos(); // Try showing your repos if PR search fails
        }
    }

    async function fetchFallbackRepos() {
        const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (repoRes.ok) {
            const repos = await repoRes.json();
            renderCards(repos, false);
        } else {
            grid.innerHTML = '<div class="vhs-text" style="grid-column: 1/-1;">CRITICAL_FAILURE: UNABLE_TO_SYNC</div>';
        }
    }

    // Replace your existing renderCards function in github-api.js
    function renderCards(items, isPR) {
        grid.innerHTML = '';
        let totalStars = 0;

        items.forEach((item, index) => {
            const rarities = ['common', 'uncommon', 'rare', 'legendary'];
            const rarity = rarities[Math.min(index, 3)];

            const title = isPR ? item.repository_url.split('/').pop().toUpperCase() : item.name.toUpperCase();
            const desc = isPR ? item.title : (item.description || "EXPERIMENTAL_AI_MODULE");
            const url = item.html_url;
            const status = isPR ? `PR #${item.number}` : (item.language || "DATA");

            if (!isPR) totalStars += item.stargazers_count;

            const card = document.createElement('div');
            // Combined classes for the Balatro effects
            card.className = `skill-card joker-card ${rarity}`;
            card.innerHTML = `
            <div class="rarity-tag">${rarity.toUpperCase()}</div>
            <img src="/images/project%20avatars/5.png" class="card-img" alt="opensource icon">
            <div>
                <h3 class="card-title">${title}</h3>
                <p class="card-desc" style="color: #444; font-size: 11px; font-weight: bold;">${desc}</p>
            </div>
            <div class="card-footer" style="border-top: 1px dashed #ccc; padding-top: 10px;">
                <div class="card-level" style="color: #666; font-size: 10px; margin-bottom: 10px;">${status}</div>
                <a href="${url}" class="pixel-button" style="font-size: 10px; padding: 5px 10px; display: block;" target="_blank">
                    [ ACCESS ]
                </a>
            </div>
        `;
            grid.appendChild(card);
        });

        if (!isPR) document.getElementById('total-stars').innerText = totalStars.toString().padStart(2, '0');

        // Re-trigger the 3D tilt logic
        if (typeof initBalatroEffects === 'function') initBalatroEffects();
    }

    fetchGitHubData();
});