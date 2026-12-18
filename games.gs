const games = [
    {
        name: "DERVISH SPACE",
        description: "Управляй космическим кораблём, уклоняйся от астероидов и устанавливай рекорды!",
        icon: "🚀",
        file: "games/avoid.html",
        price: 0,
        category: "Аркада"
    }

    // Новые игры будем добавлять сюда
];

const catalog = document.getElementById("games-list");

games.forEach(game => {
    const card = document.createElement("article");
    card.className = "game";

    const cover = document.createElement("div");
    cover.className = "cover";
    cover.textContent = game.icon;

    const info = document.createElement("div");
    info.className = "game-info";

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = game.category;

    const button = document.createElement("a");
    button.className = "play";
    button.href = game.file;
    button.textContent = game.price === 0
        ? "▶ ИГРАТЬ"
        : "🪙 " + game.price + " COINS";

    info.append(title, description, category, button);
    card.append(cover, info);
    catalog.append(card);
});
