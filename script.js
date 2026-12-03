
const clubs = [
    { name: "Flamengo", icon: "🔴" },
    { name: "Palmeiras", icon: "🟢" },
    { name: "Corinthians", icon: "⚫" },
    { name: "São Paulo", icon: "🔴" },
    { name: "Santos", icon: "⚪" },
    { name: "Botafogo", icon: "⚫" },
    { name: "Fluminense", icon: "🟢" },
    { name: "Vasco", icon: "⚫" },
    { name: "Grêmio", icon: "🔵" },
    { name: "Internacional", icon: "🔴" },
    { name: "Cruzeiro", icon: "🔵" },
    { name: "Atlético-MG", icon: "⚫" },
    { name: "Bahia", icon: "🔵" },
    { name: "Fortaleza", icon: "🔴" },
    { name: "Athletico-PR", icon: "🔴" },
    { name: "Red Bull Bragantino", icon: "⚪" },
    { name: "Ceará", icon: "⚫" },
    { name: "Sport", icon: "🔴" },
    { name: "Goiás", icon: "🟢" },
    { name: "Coritiba", icon: "🟢" }
];

const transfers = [
    {
        player: "Jogador Exemplo 1",
        club: "Palmeiras",
        current: "Clube de origem",
        type: "Contratação",
        status: "Em negociação",
        source: "GE",
        link: "#",
        date: "03/12/2026"
    },
    {
        player: "Jogador Exemplo 2",
        club: "Flamengo",
        current: "Clube de origem",
        type: "Contratação",
        status: "Oficial",
        source: "ESPN",
        link: "#",
        date: "03/12/2026"
    },
    {
        player: "Jogador Exemplo 3",
        club: "Corinthians",
        current: "Clube de origem",
        type: "Saída",
        status: "Especulação",
        source: "UOL",
        link: "#",
        date: "02/12/2026"
    },
    {
        player: "Jogador Exemplo 4",
        club: "São Paulo",
        current: "Clube de origem",
        type: "Contratação",
        status: "Oficial",
        source: "GE",
        link: "#",
        date: "02/12/2026"
    },
    {
        player: "Jogador Exemplo 5",
        club: "Santos",
        current: "Clube de origem",
        type: "Contratação",
        status: "Em negociação",
        source: "ESPN",
        link: "#",
        date: "01/12/2026"
    },
    {
        player: "Jogador Exemplo 6",
        club: "Grêmio",
        current: "Clube de origem",
        type: "Contratação",
        status: "Especulação",
        source: "UOL",
        link: "#",
        date: "01/12/2026"
    }
];

let selectedClub = "";
let selectedFilter = "Todos";

function renderClubs() {
    const container = document.getElementById("clubs");

    container.innerHTML = clubs.map(club => `
        <button class="club ${selectedClub === club.name ? "selected" : ""}"
            onclick="selectClub('${club.name}')">
            <span class="shield">${club.icon}</span>
            <strong>${club.name}</strong>
        </button>
    `).join("");
}

function selectClub(name) {
    selectedClub = selectedClub === name ? "" : name;
    renderClubs();
    renderTransfers();
}

function renderTransfers() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = transfers.filter(item => {
        const matchesClub = !selectedClub || item.club === selectedClub;
        const matchesFilter = selectedFilter === "Todos" || item.status === selectedFilter;
        const matchesSearch =
            item.player.toLowerCase().includes(search) ||
            item.club.toLowerCase().includes(search);

        return matchesClub && matchesFilter && matchesSearch;
    });

    document.getElementById("transfers").innerHTML = filtered.length
        ? filtered.map(item => `
            <article class="transfer">
                <h3>${item.player}</h3>
                <p><strong>Clube:</strong> ${item.club}</p>
                <p><strong>Origem:</strong> ${item.current}</p>
                <p><strong>Movimentação:</strong> ${item.type}</p>
                <p><strong>Atualização:</strong> ${item.date}</p>
                <span class="status">${item.status.toUpperCase()}</span>
                <p>Fonte: ${item.source}</p>
                <a href="${item.link}" target="_blank">Consultar informação ↗</a>
            </article>
        `).join("")
        : "<p>Nenhuma movimentação encontrada.</p>";
}

document.getElementById("search").addEventListener("input", renderTransfers);

document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filters button.active").classList.remove("active");
        button.classList.add("active");
        selectedFilter = button.dataset.filter;
        renderTransfers();
    });
});

renderClubs();
renderTransfers();
