
var meals = [
  {
    id: 1, name: "Caesar Salad",
    description: "Crisp romaine lettuce with creamy Caesar dressing and parmesan",
    image: "images/caesar-salad.webp", rating: 4.4, reviews: 198,
    difficulty: "Easy", category: "Mediterranean", prepTime: 15, cookTime: 0, servings: 2,
    ingredients: ["1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese", "1 cup croutons", "Lemon wedges", "Black pepper"],
    instructions: ["Wash and dry the romaine lettuce. Tear it into bite-sized pieces.", "Place lettuce in a large salad bowl.", "Add Caesar dressing and toss until evenly coated.", "Add croutons and parmesan cheese.", "Finish with black pepper and serve immediately."],
    nutrition: { calories: "320 kcal", protein: "12g", carbohydrates: "18g", fat: "22g", fiber: "3g", sodium: "680mg" },
    tips: ["Use cold, crisp lettuce for the best texture.", "Make homemade croutons for better flavor.", "Add grilled chicken for a complete meal.", "Don't dress the salad until ready to serve."]
  },
  {
    id: 2, name: "Classic Lasagna",
    description: "Oven-baked layers of pasta, rich tomato sauce and melted cheese",
    image: "images/lasagna.jpg", rating: 4.8, reviews: 326,
    difficulty: "Medium", category: "Italian", prepTime: 25, cookTime: 45, servings: 6,
    ingredients: ["9 lasagna sheets", "400g ground beef", "2 cups tomato sauce", "1 cup ricotta cheese", "1 1/2 cups mozzarella", "1/2 cup parmesan", "1 onion, chopped", "Salt, pepper and oregano"],
    instructions: ["Preheat the oven to 180°C.", "Cook onion and ground beef in a pan until browned.", "Add tomato sauce and seasoning, then simmer for 10 minutes.", "Layer sauce, lasagna sheets and cheeses in a baking dish.", "Repeat the layers and finish with mozzarella and parmesan.", "Bake until bubbling and golden. Rest before slicing."],
    nutrition: { calories: "480 kcal", protein: "29g", carbohydrates: "42g", fat: "21g", fiber: "4g", sodium: "760mg" },
    tips: ["Let the lasagna rest before cutting so the layers hold.", "Cover with foil for the first part of baking.", "Use freshly grated cheese for a smoother melt."]
  },
  {
    id: 3, name: "Garlic Butter Shrimp",
    description: "Juicy shrimp sautéed in garlic butter with fresh herbs",
    image: "images/garlic-butter-shrimp.webp", rating: 4.7, reviews: 214,
    difficulty: "Easy", category: "Seafood", prepTime: 10, cookTime: 10, servings: 2,
    ingredients: ["400g large shrimp, peeled", "3 tbsp butter", "3 garlic cloves, minced", "1 tbsp olive oil", "1 tbsp lemon juice", "1 tbsp chopped parsley", "Salt and black pepper"],
    instructions: ["Pat the shrimp dry and season with salt and pepper.", "Heat olive oil and butter in a skillet.", "Add garlic and cook briefly until fragrant.", "Add shrimp in a single layer and cook until pink, turning once.", "Stir in lemon juice and parsley, then serve immediately."],
    nutrition: { calories: "290 kcal", protein: "32g", carbohydrates: "3g", fat: "17g", fiber: "0g", sodium: "620mg" },
    tips: ["Do not overcrowd the pan; cook in batches if needed.", "Shrimp cook quickly, so watch them closely.", "Serve with lemon wedges and warm bread."]
  },
  {
    id: 4, name: "Crispy Samosas",
    description: "Golden pastry triangles filled with a warmly spiced potato mixture",
    image: "images/crispy-samosas.webp", rating: 4.6, reviews: 175,
    difficulty: "Medium", category: "Indian", prepTime: 30, cookTime: 20, servings: 4,
    ingredients: ["8 samosa pastry sheets", "2 potatoes, boiled and mashed", "1/2 cup peas", "1 small onion, chopped", "1 tsp curry powder", "1/2 tsp cumin", "2 tbsp chopped coriander", "Oil for cooking"],
    instructions: ["Cook onion in a little oil until soft.", "Add peas, potatoes, curry powder and cumin.", "Stir in coriander and let the filling cool.", "Fill and fold pastry sheets into triangles, sealing the edges.", "Bake or shallow-fry until crisp and golden."],
    nutrition: { calories: "260 kcal", protein: "6g", carbohydrates: "34g", fat: "11g", fiber: "4g", sodium: "390mg" },
    tips: ["Cool the filling before folding the pastry.", "Seal edges well to prevent the filling from escaping.", "Serve with mint chutney or yogurt dip."]
  },
  {
    id: 5, name: "Creamy Tomato Soup",
    description: "Smooth tomato soup finished with cream, herbs and toasted seeds",
    image: "images/tomato-soup.webp", rating: 4.5, reviews: 192,
    difficulty: "Easy", category: "Comfort Food", prepTime: 10, cookTime: 25, servings: 3,
    ingredients: ["700g ripe tomatoes", "1 small onion, chopped", "2 garlic cloves", "2 cups vegetable stock", "1/4 cup cooking cream", "1 tbsp olive oil", "Fresh basil", "Salt and black pepper"],
    instructions: ["Heat olive oil in a pot and soften the onion.", "Add garlic and tomatoes, then cook for 5 minutes.", "Pour in vegetable stock and simmer until tomatoes are soft.", "Blend until smooth, taking care with the hot liquid.", "Stir in cream, season and warm gently before serving."],
    nutrition: { calories: "185 kcal", protein: "5g", carbohydrates: "19g", fat: "10g", fiber: "4g", sodium: "540mg" },
    tips: ["Use ripe tomatoes for a naturally sweet flavor.", "Blend carefully in batches if using a countertop blender.", "Add cream just before serving."]
  },
  {
    id: 6, name: "Chicken Sandwich",
    description: "Fresh sandwich layered with chicken, greens and ripe tomatoes",
    image: "images/chicken-sandwich.webp", rating: 4.5, reviews: 238,
    difficulty: "Easy", category: "Quick Meals", prepTime: 10, cookTime: 15, servings: 2,
    ingredients: ["2 sandwich rolls", "2 chicken breast fillets", "2 lettuce leaves", "1 tomato, sliced", "2 cheese slices", "2 tbsp mayonnaise", "1 tsp paprika", "Salt and black pepper"],
    instructions: ["Season chicken with paprika, salt and pepper.", "Cook chicken in a lightly oiled pan until fully cooked.", "Toast the sandwich rolls lightly.", "Spread mayonnaise on the rolls.", "Add lettuce, chicken, cheese and tomato, then serve."],
    nutrition: { calories: "430 kcal", protein: "31g", carbohydrates: "39g", fat: "16g", fiber: "3g", sodium: "710mg" },
    tips: ["Let chicken rest briefly before slicing.", "Toast the bread to help keep the sandwich from getting soggy.", "Add avocado or pickles for extra flavor."]
  },
  {
    id: 7, name: "Creamy Carbonara",
    description: "Silky pasta tossed with parmesan, black pepper and crispy bites",
    image: "images/creamy-carbonara.webp", rating: 4.8, reviews: 301,
    difficulty: "Medium", category: "Italian", prepTime: 10, cookTime: 15, servings: 2,
    ingredients: ["200g spaghetti", "100g pancetta or beef bacon", "2 egg yolks", "1/2 cup grated parmesan", "Black pepper", "Salt"],
    instructions: ["Cook spaghetti in salted water until al dente; reserve pasta water.", "Cook pancetta in a pan until crisp.", "Whisk egg yolks with parmesan and black pepper.", "Add drained pasta to the pan and remove it from the heat.", "Toss with the egg mixture, adding pasta water gradually until creamy.", "Serve immediately with extra parmesan."],
    nutrition: { calories: "520 kcal", protein: "23g", carbohydrates: "58g", fat: "22g", fiber: "3g", sodium: "690mg" },
    tips: ["Take the pan off the heat before adding the egg mixture.", "Use pasta water to create a silky sauce.", "Serve immediately for the best texture."]
  },
  {
    id: 8, name: "Vegetable Noodles",
    description: "Stir-fried noodles with colorful vegetables and a savory sauce",
    image: "images/vegetable-noodles.webp", rating: 4.4, reviews: 166,
    difficulty: "Easy", category: "Asian", prepTime: 15, cookTime: 12, servings: 3,
    ingredients: ["250g noodles", "1 carrot, julienned", "1 bell pepper, sliced", "1 cup shredded cabbage", "2 tbsp soy sauce", "1 tbsp sesame oil", "1 garlic clove, minced", "1 tsp grated ginger"],
    instructions: ["Cook noodles according to the package directions and drain.", "Heat sesame oil in a wok or large pan.", "Add garlic, ginger and vegetables; stir-fry until just tender.", "Add noodles and soy sauce.", "Toss over high heat until everything is evenly coated."],
    nutrition: { calories: "340 kcal", protein: "9g", carbohydrates: "58g", fat: "8g", fiber: "5g", sodium: "820mg" },
    tips: ["Prepare and slice all vegetables before heating the pan.", "Keep the vegetables slightly crisp.", "Adjust soy sauce to taste."]
  },
  {
    id: 9, name: "Grilled Steak",
    description: "Tender grilled steak with a rich seared crust and juicy center",
    image: "images/grilled-steak.webp", rating: 4.9, reviews: 287,
    difficulty: "Medium", category: "Main Course", prepTime: 10, cookTime: 12, servings: 2,
    ingredients: ["2 beef steaks", "1 tbsp olive oil", "1 tbsp butter", "2 garlic cloves, crushed", "Fresh rosemary or thyme", "Salt", "Freshly ground black pepper"],
    instructions: ["Pat steaks dry and season both sides generously.", "Heat a heavy pan until very hot and add olive oil.", "Sear steaks on both sides to your preferred doneness.", "Add butter, garlic and herbs; baste briefly.", "Rest before slicing and serving."],
    nutrition: { calories: "460 kcal", protein: "42g", carbohydrates: "1g", fat: "31g", fiber: "0g", sodium: "520mg" },
    tips: ["Pat the steak dry for a better sear.", "Use a meat thermometer for consistent doneness.", "Rest the steak before slicing against the grain."]
  }
];

var currentMeal = meals[0];
var activeTab = "ingredients";
var favorites = [];
var history = [currentMeal.id];

function getElement(selector) {
  return document.querySelector(selector);
}

function getRandomMeal() {
  var randomIndex = Math.floor(Math.random() * meals.length);

  if (meals[randomIndex].id === currentMeal.id) {
    randomIndex = (randomIndex + 1) % meals.length;
  }

  return meals[randomIndex];
}

function displayMeal(meal) {
  currentMeal = meal;

  getElement("#mealImage").src = meal.image;
  getElement("#mealImage").alt = meal.name;
  getElement("#rating").textContent = meal.rating.toFixed(1);
  getElement("#reviews").textContent = "(" + meal.reviews + " reviews)";
  getElement("#mealName").textContent = meal.name;
  getElement("#description").textContent = meal.description;
  getElement("#difficulty").textContent = meal.difficulty;
  getElement("#difficulty").className = "pill " + meal.difficulty.toLowerCase();
  getElement("#category").textContent = meal.category;
  getElement("#prepTime").textContent = meal.prepTime + " min";
  getElement("#cookTime").textContent = meal.cookTime + " min";
  getElement("#servings").textContent = meal.servings + " people";

  displayTab(activeTab);
  displayPreparationNotice(meal);
  updateSaveButton();

  if (history[history.length - 1] !== meal.id) {
    history.push(meal.id);
  }
}

function displayPreparationNotice(meal) {
  var notice = getElement("#notice");

  if (meal.prepTime + meal.cookTime > 45) {
    notice.innerHTML =
      '<span class="notice-icon"><i class="fa fa-exclamation-triangle"></i></span>' +
      '<span class="notice-copy"><strong>Extended Preparation Time</strong>' +
      '<span>This recipe takes more than 45 minutes to prepare. Plan accordingly!</span></span>';

    notice.className = "notice warning";
  } else {
    notice.innerHTML = "";
    notice.className = "notice";
  }
}

function displayTab(tabName) {
  activeTab = tabName;

  var tabs = document.querySelectorAll(".tab");

  for (var i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute("data-tab") === tabName) {
      tabs[i].classList.add("active");
      tabs[i].setAttribute("aria-selected", "true");
    } else {
      tabs[i].classList.remove("active");
      tabs[i].setAttribute("aria-selected", "false");
    }
  }

  var contentArea = getElement("#contentArea");

  if (tabName === "ingredients") {
    var ingredientsHTML = '<ol class="ingredient-list">';

    for (var j = 0; j < currentMeal.ingredients.length; j++) {
      ingredientsHTML +=
        '<li><span class="number">' + (j + 1) +
        '</span><span>' + currentMeal.ingredients[j] + '</span></li>';
    }

    ingredientsHTML += "</ol>";
    contentArea.innerHTML = ingredientsHTML;

  } else if (tabName === "instructions") {
    var stepsHTML = '<div class="steps">';

    for (var k = 0; k < currentMeal.instructions.length; k++) {
      stepsHTML +=
        '<div class="step">' +
        '<span class="step-num">' + (k + 1) + '</span>' +
        '<span>' + currentMeal.instructions[k] + '</span>' +
        '</div>';
    }

    stepsHTML += "</div>";
    contentArea.innerHTML = stepsHTML;

  } else if (tabName === "nutrition") {
    var icons = ["fa-fire", "fa-heart", "fa-leaf", "fa-tint", "fa-leaf", "fa-cube"];
    var nutritionHTML = '<div class="nutrition-grid">';
    var nutritionNames = Object.keys(currentMeal.nutrition);

    for (var n = 0; n < nutritionNames.length; n++) {
      var name = nutritionNames[n];
      var value = currentMeal.nutrition[name];
      var displayName = name.charAt(0).toUpperCase() + name.slice(1);

      nutritionHTML +=
        '<div class="nutrition-item">' +
        '<span class="nutrition-icon"><i class="fa ' + icons[n] + '"></i></span>' +
        '<span>' + displayName + '</span>' +
        '<strong>' + value + '</strong>' +
        '</div>';
    }

    nutritionHTML += "</div>";
    contentArea.innerHTML = nutritionHTML;

  } else {
    var tipsHTML = '<div class="tips">';

    for (var t = 0; t < currentMeal.tips.length; t++) {
      tipsHTML +=
        '<div class="tip">' +
        '<span class="tip-mark"><i class="fa fa-check"></i></span>' +
        '<span>' + currentMeal.tips[t] + '</span>' +
        '</div>';
    }

    tipsHTML += "</div>";
    contentArea.innerHTML = tipsHTML;
  }
}

function updateSaveButton() {
  var saved = favorites.indexOf(currentMeal.id) !== -1;

  if (saved) {
    getElement("#saveBtn").classList.add("saved");
    getElement("#saveBtn").innerHTML = '<i class="fa fa-bookmark"></i>';
  } else {
    getElement("#saveBtn").classList.remove("saved");
    getElement("#saveBtn").innerHTML = '<i class="fa fa-bookmark-o"></i>';
  }

  getElement("#favCount").textContent = favorites.length;

  if (favorites.length > 0) {
    getElement("#favCount").style.display = "inline-block";
  } else {
    getElement("#favCount").style.display = "none";
  }
}

function toggleFavorite() {
  var index = favorites.indexOf(currentMeal.id);

  if (index !== -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(currentMeal.id);
  }

  updateSaveButton();
}

function showModal(title, recipeList) {
  getElement("#modalTitle").textContent = title;

  var modalContent = getElement("#modalContent");

  if (recipeList.length === 0) {
    modalContent.innerHTML =
      '<div class="empty-state">Nothing here yet. Explore recipes and save your favorites!</div>';
  } else {
    var modalHTML = "";

    for (var i = 0; i < recipeList.length; i++) {
      var meal = recipeList[i];

      modalHTML +=
        '<div class="modal-row">' +
        '<img src="' + meal.image + '" alt="' + meal.name + '">' +
        '<div><strong>' + meal.name + '</strong><br>' +
        '<small>' + meal.category + ' · ' +
        (meal.prepTime + meal.cookTime) + ' min</small></div>' +
        '<button type="button" onclick="openRecipe(' + meal.id + ')">View</button>' +
        '</div>';
    }

    modalContent.innerHTML = modalHTML;
  }

  getElement("#modalBackdrop").classList.remove("hidden");
}

function openRecipe(mealId) {
  for (var i = 0; i < meals.length; i++) {
    if (meals[i].id === mealId) {
      displayMeal(meals[i]);
      closeModal();
      break;
    }
  }
}

function closeModal() {
  getElement("#modalBackdrop").classList.add("hidden");
}

function shareRecipe() {
  var shareText = "Tonight's idea: " + currentMeal.name + " — " + currentMeal.description;

  if (navigator.share) {
    navigator.share({
      title: currentMeal.name,
      text: shareText
    });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(shareText).then(function () {
      alert("Recipe details copied to clipboard!");
    });
  } else {
    alert(shareText);
  }
}

function showAbout() {
  showModal("About What's For Dinner", []);

  getElement("#modalContent").innerHTML =
    '<div class="settings-copy">' +
    '<p><strong>What\'s For Dinner</strong></p>' +
    '<p>Discover a meal, explore its ingredients and instructions, and save your favorite recipes.</p>' +
    '<p>This project uses JavaScript arrays, objects, functions and random number selection.</p>' +
    '</div>';
}

/* Button actions */

var tabs = document.querySelectorAll(".tab");

for (var i = 0; i < tabs.length; i++) {
  tabs[i].onclick = function () {
    displayTab(this.getAttribute("data-tab"));
  };
}

getElement("#randomBtn").onclick = function () {
  displayMeal(getRandomMeal());
};

getElement("#saveBtn").onclick = toggleFavorite;

getElement("#favoritesBtn").onclick = function () {
  var savedMeals = [];

  for (var i = 0; i < favorites.length; i++) {
    for (var j = 0; j < meals.length; j++) {
      if (meals[j].id === favorites[i]) {
        savedMeals.push(meals[j]);
      }
    }
  }

  showModal("Saved Recipes", savedMeals);
};

getElement("#historyBtn").onclick = function () {
  var recentMeals = [];

  for (var i = history.length - 1; i >= 0; i--) {
    for (var j = 0; j < meals.length; j++) {
      if (meals[j].id === history[i]) {
        recentMeals.push(meals[j]);
        break;
      }
    }
  }

  showModal("Recently Viewed", recentMeals);
};

getElement("#settingsBtn").onclick = showAbout;
getElement("#closeModal").onclick = closeModal;

getElement("#modalBackdrop").onclick = function (event) {
  if (event.target === getElement("#modalBackdrop")) {
    closeModal();
  }
};

/* Display the first recipe */

displayMeal(currentMeal);
