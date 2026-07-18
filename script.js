// ----- Dark / Light theme toggle -----
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

// On load: apply saved preference, or fall back to the user's OS setting
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    htmlEl.setAttribute("data-theme", "dark");
}

themeToggle.addEventListener("click", () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";

    if (isDark) {
        htmlEl.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
    } else {
        htmlEl.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
});

// ----- Render recipe cards -----
const recipeContainer = document.getElementById("recipeContainer");
const resultsCount = document.getElementById("resultsCount");

function renderRecipes(list) {
    recipeContainer.innerHTML = "";

    resultsCount.textContent = `${list.length} recipe${list.length !== 1 ? "s" : ""} found`;

    if (list.length === 0) {
        recipeContainer.innerHTML = `<p class="empty_state">No recipes match your filters.</p>`;
        return;
    }

    list.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe_card";
        card.dataset.id = recipe.id;

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <span class="recipe_category">${recipe.category}</span>
            <h3 class="recipe_title">${recipe.title}</h3>
            <div class="recipe_footer_row">
                <span class="recipe_rating"><i class="ti ti-star-filled"></i> ${recipe.rating}</span>
                <span class="recipe_time"><i class="ti ti-clock"></i> ${recipe.cookTime} min</span>
            </div>
        `;

        card.addEventListener("click", () => openRecipeModal(recipe));
        recipeContainer.appendChild(card);
    });
}

// ----- Recipe detail modal -----
const recipeModal = document.getElementById("recipeModal");
const modalClose = document.getElementById("modalClose");

function openRecipeModal(recipe) {
    document.getElementById("modalImage").src = recipe.image;
    document.getElementById("modalImage").alt = recipe.title;
    document.getElementById("modalCategory").textContent = recipe.category;
    document.getElementById("modalTitle").textContent = recipe.title;
    document.getElementById("modalCookTime").textContent = recipe.cookTime;
    document.getElementById("modalRating").textContent = recipe.rating;
    document.getElementById("modalCuisine").textContent = recipe.cuisine;
    document.getElementById("modalServings").textContent = recipe.servings;
    document.getElementById("modalMealType").textContent = recipe.mealType;
    document.getElementById("modalDietType").textContent = recipe.dietType;
    document.getElementById("modalIngredient").textContent = recipe.mainIngredient;

    const ingredientsList = document.getElementById("modalIngredientsList");
    ingredientsList.innerHTML = "";
    recipe.ingredients.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ingredientsList.appendChild(li);
    });

    const stepsList = document.getElementById("modalStepsList");
    stepsList.innerHTML = "";
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        stepsList.appendChild(li);
    });

    recipeModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
    recipeModal.classList.remove("active");
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeRecipeModal);

recipeModal.addEventListener("click", (e) => {
    if (e.target === recipeModal) {
        closeRecipeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && recipeModal.classList.contains("active")) {
        closeRecipeModal();
    }
});

// ----- Filtering & Search -----
const filterMealType = document.getElementById("filterMealType");
const filterCuisine = document.getElementById("filterCuisine");
const filterMainIngredient = document.getElementById("filterMainIngredient");
const filterDietType = document.getElementById("filterDietType");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");

let currentFilters = {
    search: "",
    mealType: "",
    cuisine: "",
    mainIngredient: "",
    dietType: ""
};

// Populate each dropdown with unique values pulled straight from recipes data
function populateDropdown(selectEl, field, placeholderLabel) {
    const uniqueValues = [...new Set(recipes.map(r => r[field]))].sort();

    selectEl.innerHTML = `<option value="">${placeholderLabel}</option>`;
    uniqueValues.forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        selectEl.appendChild(option);
    });
}

function initDropdowns() {
    populateDropdown(filterMealType, "mealType", "Meal Type");
    populateDropdown(filterCuisine, "cuisine", "Cuisine");
    populateDropdown(filterMainIngredient, "mainIngredient", "Main Ingredient");
    populateDropdown(filterDietType, "dietType", "Diet Type");
}

function applyFilters() {
    const filtered = recipes.filter(recipe => {
        const matchesSearch =
            currentFilters.search === "" ||
            recipe.title.toLowerCase().includes(currentFilters.search) ||
            recipe.category.toLowerCase().includes(currentFilters.search);

        const matchesMealType =
            currentFilters.mealType === "" || recipe.mealType === currentFilters.mealType;

        const matchesCuisine =
            currentFilters.cuisine === "" || recipe.cuisine === currentFilters.cuisine;

        const matchesIngredient =
            currentFilters.mainIngredient === "" || recipe.mainIngredient === currentFilters.mainIngredient;

        const matchesDietType =
            currentFilters.dietType === "" || recipe.dietType === currentFilters.dietType;

        return matchesSearch && matchesMealType && matchesCuisine && matchesIngredient && matchesDietType;
    });

    renderRecipes(filtered);
}

filterMealType.addEventListener("change", (e) => {
    currentFilters.mealType = e.target.value;
    applyFilters();
});

filterCuisine.addEventListener("change", (e) => {
    currentFilters.cuisine = e.target.value;
    applyFilters();
});

filterMainIngredient.addEventListener("change", (e) => {
    currentFilters.mainIngredient = e.target.value;
    applyFilters();
});

filterDietType.addEventListener("change", (e) => {
    currentFilters.dietType = e.target.value;
    applyFilters();
});

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
});

searchInput.addEventListener("input", (e) => {
    currentFilters.search = e.target.value.toLowerCase().trim();
    applyFilters();
});

clearFiltersBtn.addEventListener("click", () => {
    currentFilters = { search: "", mealType: "", cuisine: "", mainIngredient: "", dietType: "" };
    filterMealType.value = "";
    filterCuisine.value = "";
    filterMainIngredient.value = "";
    filterDietType.value = "";
    searchInput.value = "";
    applyFilters();
});

// ----- Initial load -----
initDropdowns();
renderRecipes(recipes);