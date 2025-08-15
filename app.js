// ===== Dough Class =====
class Dough {
    #hydration; 
    #gluten = 10; 
    #temp = 24; 

    constructor(name, hydration, flour) {
        this.name = name;
        this.hydration = hydration; // uses setter
        this.flour = flour;
    }

    // Encapsulation
    get hydration() {
        return this.#hydration;
    }

    set hydration(value) {
        if (value < 50 || value > 90) {
            throw new Error("Hydration must be 50 - 90%");
        }
        this.#hydration = value;
    }

    get gluten() {
        return this.#gluten;
    }

    // Abstraction
    knead(minutes) {
        this.#gluten += minutes * 0.5;
        return `${this.name} kneaded for: ${minutes} min. Gluten: ${this.#gluten.toFixed(1)}`;
    }

    rest(hours) {
        return `${this.name} rested for ${hours} hrs. Temp: ${this.#temp}℃`;
    }

    stretch() {
        return `${this.name} stretched - elasticity improved`;
    }

    bake() {
        return `🥖 ${this.name} baked with ${this.flour} flour`;
    }
}

// ===== Inheritance =====
class PizzaDough extends Dough {
    stretch() {
        return super.stretch() + " Perfect for thin crust! 🍕";
    }
    bake() {
        return `🍕 ${this.name}: Thin-Crust Pizza ready`;
    }
}

class Sourdough extends Dough {
    bake() {
        return `🍞 ${this.name}: Sourdough ready with tangy flavour`;
    }
}

// ===== DOM Elements =====
const nameInput = document.querySelector("#doughName");
const flourSelect = document.querySelector("#flourType");
const hydrationInput = document.querySelector("#hydration");
const typeSelect = document.querySelector("#doughType");
const createBtn = document.querySelector("#createBtn");
const doughContainer = document.querySelector("#doughContainer");
const bakeAllBtn = document.querySelector("#bakeAllBtn");
const logDiv = document.querySelector("#log");

// ===== Data =====
const doughs = [];

// ===== Event Listeners =====
createBtn.addEventListener("click", () => {
    try {
        const name = nameInput.value || "Unnamed Dough";
        const hydration = Number(hydrationInput.value);
        const flour = flourSelect.value;

        let newDough;
        if (typeSelect.value === "Sourdough") {
            newDough = new Sourdough(name, hydration, flour);
        } else if (typeSelect.value === "PizzaDough") {
            newDough = new PizzaDough(name, hydration, flour);
        } else {
            newDough = new Dough(name, hydration, flour);
        }

        doughs.push(newDough);
        renderDoughList();
    } catch (err) {
        alert(err.message);
    }
});

bakeAllBtn.addEventListener("click", () => {
    logDiv.innerHTML = "";
    doughs.forEach(d => log(d.bake()));
});

// ===== Helper Functions =====
function renderDoughList() {
    doughContainer.innerHTML = "";
    doughs.forEach((d) => {
        const li = document.createElement("li");
        li.textContent = `${d.name} (${d.flour}, ${d.hydration}% hydration)`;

        const kneadBtn = document.createElement("button");
        kneadBtn.textContent = "Knead";
        kneadBtn.addEventListener("click", () => log(d.knead(5)));

        const restBtn = document.createElement("button");
        restBtn.textContent = "Rest";
        restBtn.addEventListener("click", () => log(d.rest(2)));

        const stretchBtn = document.createElement("button");
        stretchBtn.textContent = "Stretch";
        stretchBtn.addEventListener("click", () => log(d.stretch()));

        const bakeBtn = document.createElement("button");
        bakeBtn.textContent = "Bake";
        bakeBtn.addEventListener("click", () => log(d.bake()));

        li.append(kneadBtn, restBtn, stretchBtn, bakeBtn);
        doughContainer.appendChild(li);
    });
}

function log(message) {
    const p = document.createElement("p");
    p.textContent = message;
    logDiv.appendChild(p);
}
