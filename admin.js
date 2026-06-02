const ADMIN_AUTH_KEY = "sariSaloAdminAuth";
const LOGIN_USERNAME = "sarisalo@2026";
const LOGIN_PASSWORD = "admin@2026";

const pageType = document.body.dataset.page;

function adminIsAuthenticated(){
return sessionStorage.getItem(ADMIN_AUTH_KEY) === "true" ||
    localStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

function requireAdminSession(){
if(!adminIsAuthenticated()){
    window.location.replace("index.html");
}
}

function signOutAdmin(){
sessionStorage.removeItem(ADMIN_AUTH_KEY);
localStorage.removeItem(ADMIN_AUTH_KEY);
window.location.replace("index.html");
}

function initLoginPage(){
const form = document.getElementById("adminLoginForm");
const usernameInput = document.getElementById("adminUsername");
const passwordInput = document.getElementById("adminPassword");
const togglePassword = document.getElementById("togglePassword");
const loginError = document.getElementById("loginError");

if(adminIsAuthenticated()){
    window.location.replace("admin.html");
    return;
}

togglePassword.addEventListener("click",()=>{
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    togglePassword.classList.toggle("is-visible", showPassword);
    togglePassword.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    togglePassword.setAttribute("aria-pressed", String(showPassword));
});

form.addEventListener("submit",(event)=>{
    event.preventDefault();

    const validLogin =
        usernameInput.value.trim() === LOGIN_USERNAME &&
        passwordInput.value === LOGIN_PASSWORD;

    if(!validLogin){
        loginError.textContent = "Invalid username or password.";
        passwordInput.focus();
        return;
    }

    sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
    window.location.href = "admin.html";
});
}

function initDashboardPage(){
requireAdminSession();

const form = document.getElementById("recipeForm");
const formTitle = document.getElementById("recipeFormTitle");
const formError = document.getElementById("recipeFormError");
const recipeIdInput = document.getElementById("recipeId");
const recipeNameInput = document.getElementById("recipeName");
const recipeDescriptionInput = document.getElementById("recipeDescription");
const recipeCategoryInput = document.getElementById("recipeCategory");
const recipeTimeInput = document.getElementById("recipeTime");
const recipeDifficultyInput = document.getElementById("recipeDifficulty");
const recipeRatingInput = document.getElementById("recipeRating");
const recipeImageUpload = document.getElementById("recipeImageUpload");
const imagePreview = document.getElementById("imagePreview");
const recipeIngredientsInput = document.getElementById("recipeIngredients");
const recipeStepsInput = document.getElementById("recipeSteps");
const clearRecipeForm = document.getElementById("clearRecipeForm");
const adminRecipeSearch = document.getElementById("adminRecipeSearch");
const adminRecipeList = document.getElementById("adminRecipeList");
const logoutAdmin = document.getElementById("logoutAdmin");
const totalRecipesStat = document.getElementById("totalRecipesStat");
const totalCategoriesStat = document.getElementById("totalCategoriesStat");
const quickRecipesStat = document.getElementById("quickRecipesStat");
const averageRatingStat = document.getElementById("averageRatingStat");

let uploadedImage = "";

function splitLines(value){
    return value.split("\n").map(line => line.trim()).filter(Boolean);
}

function resetForm(){
    form.reset();
    recipeIdInput.value = "";
    uploadedImage = "";
    imagePreview.src = "logo.png";
    recipeRatingInput.value = "4.8";
    formTitle.textContent = "Add New Recipe";
    formError.textContent = "";
}

function renderDashboard(){
    const query = adminRecipeSearch.value.toLowerCase().trim();
    const visibleRecipes = allRecipes.filter(recipe =>
        `${recipe.name} ${recipe.category} ${recipe.difficulty}`
            .toLowerCase()
            .split(/\s+/)
            .some(word => word.startsWith(query))
    );

    const averageRating = allRecipes.length
        ? allRecipes.reduce((sum, recipe) => sum + Number(recipe.rating || 0), 0) / allRecipes.length
        : 0;

    totalRecipesStat.textContent = allRecipes.length;
    totalCategoriesStat.textContent = new Set(allRecipes.map(recipe => recipe.category)).size;
    quickRecipesStat.textContent = allRecipes.filter(recipe => parseInt(recipe.time, 10) <= 30).length;
    averageRatingStat.textContent = averageRating.toFixed(1);

    adminRecipeList.innerHTML = visibleRecipes.map(recipe => `
        <article class="admin-recipe-item" data-id="${recipe.id}">
            <img src="${recipe.image}" alt="${recipe.name}">
            <div>
                <h3>${recipe.name}</h3>
                <p>${recipe.category} | ${recipe.time} | ${recipe.difficulty} | ${Number(recipe.rating || 0).toFixed(1)}</p>
            </div>
            <div class="admin-item-actions">
                <button class="small-btn edit-btn" type="button" data-action="edit">Edit</button>
                <button class="small-btn delete-btn" type="button" data-action="delete">Delete</button>
            </div>
        </article>
    `).join("") || `<p class="empty-state">No recipe matches your search.</p>`;
}

function editRecipe(id){
    const recipe = allRecipes.find(item => item.id === id);
    if(!recipe) return;

    recipeIdInput.value = recipe.id;
    recipeNameInput.value = recipe.name;
    recipeDescriptionInput.value = recipe.description;
    recipeCategoryInput.value = recipe.category;
    recipeTimeInput.value = recipe.time;
    recipeDifficultyInput.value = recipe.difficulty;
    recipeRatingInput.value = recipe.rating;
    recipeIngredientsInput.value = recipe.ingredients.join("\n");
    recipeStepsInput.value = recipe.steps.join("\n");
    uploadedImage = recipe.image;
    imagePreview.src = recipe.image;
    formTitle.textContent = `Edit ${recipe.name}`;
    form.scrollIntoView({ behavior:"smooth", block:"start" });
}

function deleteRecipe(id){
    const recipe = allRecipes.find(item => item.id === id);
    if(!recipe || !confirm(`Delete "${recipe.name}" from Sari-Salo Recipes?`)) return;

    allRecipes = allRecipes.filter(item => item.id !== id);
    saveRecipes();
    resetForm();
    renderDashboard();
}

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    formError.textContent = "";

    const ingredients = splitLines(recipeIngredientsInput.value);
    const steps = splitLines(recipeStepsInput.value);
    const existingId = recipeIdInput.value;
    const existingRecipe = allRecipes.find(recipe => recipe.id === existingId);
    const normalizedTitle = recipeNameInput.value.trim().toLowerCase();
    const duplicateRecipe = allRecipes.some(recipe =>
        recipe.name.trim().toLowerCase() === normalizedTitle &&
        recipe.id !== existingId
    );

    if(duplicateRecipe){
        formError.textContent = "Recipe already exists.";
        recipeNameInput.focus();
        return;
    }

    if(ingredients.length === 0 || ingredients.some(ingredient => !hasMeasurement(ingredient))){
        formError.textContent = "Every ingredient must include an exact measurement, such as 1 tbsp, 2 cups, 500g, or 3 cloves.";
        recipeIngredientsInput.focus();
        return;
    }

    if(steps.length < 3 || steps.some(step => step.split(/\s+/).length < 5)){
        formError.textContent = "Add at least 3 clear cooking steps with beginner-friendly instructions.";
        recipeStepsInput.focus();
        return;
    }

    const recipe = normalizeRecipe({
        id: existingId || `recipe-${Date.now()}`,
        name: recipeNameInput.value.trim(),
        description: recipeDescriptionInput.value.trim(),
        category: recipeCategoryInput.value,
        time: recipeTimeInput.value.trim(),
        difficulty: recipeDifficultyInput.value,
        rating: recipeRatingInput.value,
        image: uploadedImage || existingRecipe?.image || "logo.png",
        ingredients,
        steps
    });

    allRecipes = existingRecipe
        ? allRecipes.map(item => item.id === recipe.id ? recipe : item)
        : [recipe, ...allRecipes];

    saveRecipes();
    resetForm();
    renderDashboard();
});

adminRecipeList.addEventListener("click",(event)=>{
    const button = event.target.closest("button[data-action]");
    if(!button) return;

    const item = button.closest(".admin-recipe-item");
    const id = item?.dataset.id;

    if(button.dataset.action === "edit") editRecipe(id);
    if(button.dataset.action === "delete") deleteRecipe(id);
});

recipeImageUpload.addEventListener("change",()=>{
    const file = recipeImageUpload.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = ()=>{
        uploadedImage = reader.result;
        imagePreview.src = uploadedImage;
    };
    reader.readAsDataURL(file);
});

adminRecipeSearch.addEventListener("input", renderDashboard);
clearRecipeForm.addEventListener("click", resetForm);
logoutAdmin.addEventListener("click", signOutAdmin);

getAllRecipes();
renderDashboard();
}

if(pageType === "login") initLoginPage();
if(pageType === "dashboard") initDashboardPage();
