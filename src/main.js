
import "./style.css";

const players = [
    {
        name: "Jogador de Teste",
        discord: "@discord1",
        phase: "Phase 1",
        rank: 1,
        avatar: ""
    },
    {
        name: "Player Dois",
        discord: "@discord2",
        phase: "Phase 2",
        rank: 2,
        avatar: ""
    },
    {
        name: "Player Três",
        discord: "@discord3",
        phase: "Phase 3",
        rank: 3,
        avatar: ""
    },
    {
        name: "Player Quatro",
        discord: "@discord4",
        phase: "Phase 1",
        rank: 4,
        avatar: ""
    },
    {
        name: "Player Cinco",
        discord: "@discord5",
        phase: "Phase 2",
        rank: 5,
        avatar: ""
    },
    {
        name: "Player Seis",
        discord: "@discord6",
        phase: "Phase 1",
        rank: 6,
        avatar: ""
    },
    {
        name: "Player Sete",
        discord: "@discord7",
        phase: "Phase 3",
        rank: 7,
        avatar: ""
    },
    {
        name: "Player Oito",
        discord: "@discord8",
        phase: "Phase 2",
        rank: 8,
        avatar: ""
    },
    {
        name: "Player Nove",
        discord: "@discord9",
        phase: "Phase 1",
        rank: 9,
        avatar: ""
    },
    {
        name: "Player Dez",
        discord: "@discord10",
        phase: "Phase 2",
        rank: 10,
        avatar: ""
    }
];

const playersContainer = document.querySelector("#players");

function createPlayerCard(player) {
    const topClass = player.rank <= 3
        ? `top-player top-${player.rank}`
        : "";

    const avatarContent = player.avatar
        ? `<img src="${player.avatar}" alt="Avatar de ${player.name}">`
        : `<span>${player.name.charAt(0).toUpperCase()}</span>`;

    return `
        <article class="player-card ${topClass}">

            <div class="player-info">

                <span class="player-rank">
                    #${player.rank}
                </span>

                <div class="player-details">

                    <h3>${player.name}</h3>

                    <p class="player-discord">
                        ${player.discord}
                    </p>

                    <p class="player-phase">
                        ${player.phase}
                    </p>

                </div>

            </div>

            <div class="player-avatar">
                ${avatarContent}
            </div>

        </article>
    `;
}

if (playersContainer) {
    playersContainer.innerHTML = [...players]
        .sort((a, b) => a.rank - b.rank)
        .map(createPlayerCard)
        .join("");
}
