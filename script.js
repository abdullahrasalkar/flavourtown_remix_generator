function remix() {
  const input = document.getElementById("ingredients").value;

  if (!input.trim()) {
    alert("Please enter ingredients!");
    return;
  }

  const ingredients = input
    .split(",")
    .map(i => i.trim().toLowerCase());

  const adjectives = [
    "Spicy",
    "Cheesy",
    "Fiery",
    "Crispy",
    "Ultimate",
    "Loaded"
  ];

  const styles = [
    "Street Style",
    "Fusion",
    "Desi Remix",
    "Midnight Special",
    "Flavortown Classic"
  ];

  const recipeName =
    pick(adjectives) +
    " " +
    ingredients[0].toUpperCase() +
    " " +
    pick(styles);

  const ingredientActions = {
    maggi: "Boil water and cook the noodles until soft.",
    noodles: "Boil noodles until perfectly cooked.",
    pasta: "Cook pasta in salted boiling water.",
    rice: "Cook rice until fluffy and tender.",
    cheese: "Add cheese and stir until melted and creamy.",
    butter: "Finish with butter for richness.",
    oil: "Heat oil in a pan.",
    ghee: "Heat ghee until aromatic.",
    onion: "Saute onions until golden brown.",
    garlic: "Add garlic and saute until fragrant.",
    ginger: "Add ginger and cook briefly.",
    tomato: "Add tomatoes and cook until soft.",
    chilli: "Add chilli carefully to control spice.",
    pepper: "Sprinkle black pepper for heat.",
    salt: "Add salt to taste.",
    sugar: "Add a pinch of sugar to balance flavors.",
    capsicum: "Add capsicum and saute lightly.",
    carrot: "Add carrots and cook until tender.",
    corn: "Add corn and cook until juicy.",
    peas: "Add peas and simmer briefly.",
    paneer: "Add paneer cubes and cook gently.",
    chicken: "Cook chicken until fully done.",
    egg: "Add eggs and cook until set.",
    milk: "Pour in milk and simmer gently.",
    cream: "Add cream for a rich texture.",
    cheese_spread: "Stir in cheese spread until smooth.",
    chilli_flakes: "Sprinkle chilli flakes for extra heat.",
    oregano: "Add oregano for aroma.",
    coriander: "Garnish with fresh coriander."
  };

  let steps = [];
  let usedBase = false;

  ingredients.forEach(item => {
    let matched = false;

    for (let key in ingredientActions) {
      if (item.includes(key)) {
        steps.push(ingredientActions[key]);
        matched = true;
        break;
      }
    }

    if (!matched) {
      steps.push(`Add ${item} and cook briefly.`);
    }

    if (
      item.includes("oil") ||
      item.includes("butter") ||
      item.includes("ghee")
    ) {
      usedBase = true;
    }
  });

  if (!usedBase) {
    steps.unshift("Heat oil or butter in a pan to start cooking.");
  }

  steps.push("Mix everything well and cook for 2–3 minutes.");
  steps.push("Taste and adjust seasoning if needed.");
  steps.push("Serve hot and enjoy your Flavortown creation 🔥");

  document.getElementById("output").innerHTML = `
    <h3>🍽️ ${recipeName}</h3>
    <p><strong> 🔥Generated Recipe🔥 </strong></p>
    <ol>
      ${steps.map(step => `<li>${step}</li>`).join("")}
    </ol>
  `;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
