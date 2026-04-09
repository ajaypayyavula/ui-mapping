const data = [
    {
        title: "Card 1",
        desc: "This is the first card description",
        img: "https://picsum.photos/300/200?1"
    },
    {
        title: "Card 2",
        desc: "This is the second card description",
        img: "https://picsum.photos/300/200?2"
    },
    {
        title: "Card 3",
        desc: "This is the third card description",
        img: "https://picsum.photos/300/200?3"
    },
    {
        title: "Card 4",
        desc: "This is the fourth card description",
        img: "https://picsum.photos/300/200?4"
    }
];

const button = document.getElementById("loadBtn");
const container = document.querySelector(".cards-container");

button.addEventListener("click", () => {
    container.innerHTML = "";

    data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${item.img}">
            <h2>${item.title}</h2>
            <p>${item.desc}</p>
        `;

        container.appendChild(card);
    });
});