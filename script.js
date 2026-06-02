// script.js

const recipes = {

/* =========================
VEGETABLES
========================= */

vegetables:[

{
name:"Pinakbet",
image:"pinakbet.png",
description:"A colorful Ilocano vegetable dish simmered with savory bagoong.",

ingredients:[
"250g pork",
"1 talong",
"1 ampalaya",
"1 kalabasa",
"sitaw",
"okra",
"kamatis",
"sibuyas",
"bawang",
"bagoong"
],

steps:[
"Igisa ang bawang at sibuyas.",
"Idagdag ang kamatis.",
"Ilagay ang baboy.",
"Idagdag ang bagoong.",
"Ibuhos ang tubig.",
"Ilagay ang kalabasa.",
"Idagdag ang sitaw at okra.",
"Isunod ang talong at ampalaya.",
"Lutuin hanggang malambot.",
"Ihain."
]
},

{
name:"Chopsuey",
image:"Chopsuey.jpg",
description:"A saucy stir-fry packed with tender chicken and crisp vegetables.",

ingredients:[
"broccoli",
"carrot",
"repolyo",
"chicken",
"bawang",
"sibuyas"
],

steps:[
"Igisa ang bawang at sibuyas.",
"Ilagay ang manok.",
"Idagdag ang gulay.",
"Timplahan.",
"Ihain."
]
},

{
name:"Laing",
image:"laing.jpg",
description:"Taro leaves slowly cooked in creamy coconut milk with a spicy kick.",

ingredients:[
"dahon ng gabi",
"gata",
"sili",
"bawang"
],

steps:[
"Pakuluin ang gata.",
"Ilagay ang bawang.",
"Idagdag ang dahon.",
"Timplahan.",
"Ihain."
]
},

{
name:"Ginisang Monggo",
image:"mongo.jpg",
description:"Comforting mung bean stew enriched with tomatoes and leafy greens.",

ingredients:[
"monggo",
"malunggay",
"kamatis"
],

steps:[
"Pakuluan ang monggo.",
"Igisa ang rekado.",
"Ihalo.",
"Ihain."
]
},

{
name:"Tortang Talong",
image:"tortang-talong-recipe.jpg",
description:"A smoky eggplant omelet fried until golden and comforting.",

ingredients:[
"talong",
"itlog",
"asin"
],

steps:[
"Ihaw ang talong.",
"Balatan.",
"Isawsaw sa itlog.",
"Iprito."
]
},


{
name:"Ginisang Pechay",
image:"pechay.jpg",
description:"Tender pechay quickly sauteed with aromatics and savory oyster sauce.",

ingredients:[
"pechay",
"bawang",
"sibuyas",
"oyster sauce"
],

steps:[
"Igisa ang bawang.",
"Ilagay ang sibuyas.",
"Idagdag ang pechay.",
"Timplahan.",
"Ihain."
]
},

{
name:"Adobong Kangkong",
image:"adobong-kangkong-recipe.jpg",
description:"Fresh water spinach coated in a tangy garlic adobo glaze.",

ingredients:[
"kangkong",
"toyo",
"bawang",
"suka"
],

steps:[
"Igisa ang bawang.",
"Ilagay ang kangkong.",
"Idagdag ang toyo at suka.",
"Lutuin.",
"Ihain."
]
},

{
name:"Ginataang Kalabasa",
image:"ginataang-kalabasa-recipe.jpg",
description:"A creamy squash and vegetable dish cooked in rich coconut milk.",

ingredients:[
"kalabasa",
"gata",
"sitaw",
"bawang"
],

steps:[
"Igisa ang bawang.",
"Ilagay ang kalabasa.",
"Ibuhos ang gata.",
"Idagdag ang sitaw.",
"Ihain."
]
},

{
name:"Ensaladang Talong",
image:"enseladang talong.jpg",
description:"Smoky grilled eggplant tossed with tomatoes and sharp onions.",

ingredients:[
"talong",
"kamatis",
"sibuyas"
],

steps:[
"Ihaw ang talong.",
"Balatan.",
"Haluin ang sangkap.",
"Ihain."
]
},

{
name:"Vegetable Lumpia",
image:"lumpia.jpg",
description:"Crispy spring rolls filled with fresh vegetables and flavor.",

ingredients:[
"wrapper",
"carrot",
"repolyo",
"beans"
],

steps:[
"Ihanda ang gulay.",
"Ibalot.",
"Iprito.",
"Ihain."
]
}
],


/* =========================
CHICKEN
========================= */

chicken:[

{
name:"Chicken Curry",
image:"chicken-curry-recipe.jpg",
description:"Tender chicken and vegetables bathed in a fragrant coconut curry.",

ingredients:[
"1 kilo chicken",
"potato",
"carrot",
"curry powder",
"gata"
],

steps:[
"Igisa ang rekado.",
"Ilagay ang manok.",
"Idagdag ang gulay.",
"Ibuhos ang gata.",
"Ihain."
]
},

{
name:"Chicken Inasal",
image:"chicken_inasal_recipe.jpg",
description:"Char-grilled chicken brightened with calamansi and savory marinade.",

ingredients:[
"chicken",
"calamansi",
"garlic",
"pepper"
],

steps:[
"I-marinate.",
"Ihanda ang grill.",
"Ihaw.",
"Ihain."
]
},

{
name:"Chicken Adobo",
image:"chicken-adobo.jpg",
description:"Classic chicken braised in soy sauce, vinegar, and plenty of garlic.",

ingredients:[
"chicken",
"soy sauce",
"vinegar",
"garlic"
],

steps:[
"I-marinate.",
"Igisa.",
"Ilagay ang sauce.",
"Pakuluin."
]
},

{
name:"Fried Chicken",
image:"best-fried-chicken.jpg",
description:"Juicy chicken wrapped in a crisp, golden, crowd-pleasing crust.",

ingredients:[
"chicken",
"flour",
"egg"
],

steps:[
"Balutin.",
"Iprito.",
"Ihain."
]
},

{
name:"Chicken Afritada",
image:"chicken-afritada.jpg",
description:"Homey chicken stew simmered with potatoes in rich tomato sauce.",

ingredients:[
"chicken",
"tomato sauce",
"potato"
],

steps:[
"Igisa.",
"Ilagay manok.",
"Pakuluin.",
"Ihain."
]
},
{
name:"Chicken Tinola",
image:"tinola.jpg",
description:"A soothing ginger chicken soup with tender papaya and leafy greens.",

ingredients:[
"chicken",
"papaya",
"dahon ng sili",
"luya"
],

steps:[
"Igisa ang luya.",
"Ilagay ang manok.",
"Pakuluin.",
"Idagdag ang papaya.",
"Ihain."
]
},

{
name:"Chicken Teriyaki",
image:"Easy-Teriyaki-Chicken.jpg",
description:"Glossy chicken glazed with a sweet-savory garlic soy sauce.",

ingredients:[
"chicken",
"soy sauce",
"sugar",
"garlic"
],

steps:[
"I-marinate.",
"Iprito ang manok.",
"Ilagay ang sauce.",
"Ihain."
]
},

{
name:"Buffalo Wings",
image:"buffalo.jpg",
description:"Crisp chicken wings tossed in a buttery, fiery hot sauce.",

ingredients:[
"chicken wings",
"hot sauce",
"butter"
],

steps:[
"Iprito.",
"Ihalo sa sauce.",
"Ihain."
]
},

{
name:"Chicken Fillet",
image:"fillet.jpg",
description:"Tender chicken breast fried with a light and crunchy golden coating.",

ingredients:[
"chicken breast",
"flour",
"egg"
],

steps:[
"Balutin.",
"Iprito.",
"Ihain."
]
},

{
name:"Sweet and Sour Chicken",
image:"Sweet-and-Sour-Chicken.jpg",
description:"Crispy chicken in a bright sweet-sour sauce with pineapple and peppers.",

ingredients:[
"chicken",
"pineapple",
"bell pepper"
],

steps:[
"Iprito ang manok.",
"Ilagay ang sauce.",
"Idagdag gulay.",
"Ihain."
]
}
],


/* =========================
PORK
========================= */

pork:[

{
name:"Pork Sinigang",
image:"sinigang-na-baboy.jpg",
description:"Tender pork in a comforting sour tamarind broth with vegetables.",

ingredients:[
"pork",
"kamatis",
"sibuyas",
"sinigang mix"
],

steps:[
"Pakuluan ang pork.",
"Ilagay rekado.",
"Idagdag gulay.",
"Ihain."
]
},

{
name:"Lechon Kawali",
image:"ND-Lechon-Kawali.jpg",
description:"Crunchy pork belly with juicy layers and irresistible golden skin.",

ingredients:[
"pork belly",
"asin"
],

steps:[
"Pakuluan.",
"Palamigin.",
"Iprito."
]
},

{
name:"Pork Menudo",
image:"pork m.jpg",
description:"Festive pork stew with tender potatoes and carrots in tomato sauce.",

ingredients:[
"pork",
"carrot",
"potato"
],

steps:[
"Igisa.",
"Ilagay karne.",
"Pakuluin."
]
},

{
name:"Sisig",
image:"sisig.jpg",
description:"Sizzling chopped pork tossed with onions, citrus, and chilies.",

ingredients:[
"pork",
"sibuyas",
"sili"
],

steps:[
"Ihaw.",
"Tadtarin.",
"Haluin."
]
},

{
name:"Pork Steak",
image:"pork stk.jpeg",
description:"Savory pork slices simmered in soy-calamansi sauce with onions.",

ingredients:[
"pork",
"soy sauce",
"onion"
],

steps:[
"Igisa.",
"Ilagay pork.",
"Ihain."
]
},
{
name:"Crispy Pata",
image:"Crispy-Pata.jpg",
description:"Celebration-ready pork leg fried until deeply crisp and tender.",

ingredients:[
"pata",
"asin",
"paminta"
],

steps:[
"Pakuluan.",
"Palamigin.",
"Iprito.",
"Ihain."
]
},

{
name:"Pork Adobo",
image:"Pork-Adobo.jpg",
description:"Succulent pork slowly braised in garlicky soy and vinegar sauce.",

ingredients:[
"pork",
"toyo",
"suka",
"bawang"
],

steps:[
"Igisa.",
"Ilagay pork.",
"Pakuluin.",
"Ihain."
]
},

{
name:"Bicol Express",
image:"Bicol-Express-.jpg",
description:"Fiery pork simmered in creamy coconut milk with bold chilies.",

ingredients:[
"pork",
"gata",
"sili"
],

steps:[
"Igisa.",
"Ilagay pork.",
"Ibuhos gata.",
"Ihain."
]
},

{
name:"Dinuguan",
image:"dinuguan.jpg",
description:"Rich and savory pork stew seasoned with vinegar and gentle heat.",

ingredients:[
"pork",
"dugo",
"sili"
],

steps:[
"Igisa.",
"Ilagay karne.",
"Ibuhos dugo.",
"Ihain."
]
},

{
name:"Pork BBQ",
image:"bbq.jpg",
description:"Sweet-savory skewered pork grilled to smoky caramelized perfection.",

ingredients:[
"pork",
"banana ketchup",
"soy sauce"
],

steps:[
"I-marinate.",
"Tusukin.",
"Ihaw.",
"Ihain."
]
}
],


/* =========================
SEAFOOD
========================= */

seafood:[

{
name:"Garlic Butter Shrimp",
image:"Butter-Shrimp-recipe.jpg",
description:"Plump shrimp sauteed in buttery garlic sauce until juicy and bright.",

ingredients:[
"shrimp",
"garlic",
"butter"
],

steps:[
"Igisa.",
"Ilagay hipon.",
"Ihain."
]
},

{
name:"Grilled Bangus",
image:"ibangus.jpg",
description:"Smoky milkfish grilled with fresh tomato filling for seaside flavor.",

ingredients:[
"bangus",
"kamatis"
],

steps:[
"Linisin.",
"Ihaw.",
"Ihain."
]
},

{
name:"Calamares",
image:"calamares.jpg",
description:"Golden squid rings fried crisp and perfect for dipping.",

ingredients:[
"squid",
"flour"
],

steps:[
"Balutin.",
"Iprito."
]
},

{
name:"Fish Fillet",
image:"Fried-Fish-Fillet-.jpg",
description:"Delicate fish fillets fried until crisp outside and flaky inside.",

ingredients:[
"fish",
"flour"
],

steps:[
"Iprito.",
"Ihain."
]
},

{
name:"Escabeche",
image:"escabes.jpg",
description:"Fried fish dressed in a vibrant sweet-and-sour vinegar sauce.",

ingredients:[
"fish",
"vinegar"
],

steps:[
"Iprito.",
"Lagyan sauce."
]
},

{
name:"Sinigang na Hipon",
image:"sinigang hipon.jpg",
description:"Fresh shrimp and greens swimming in a lively sour tamarind broth.",

ingredients:[
"shrimp",
"kangkong",
"sinigang mix"
],

steps:[
"Pakuluan.",
"Ilagay hipon.",
"Idagdag gulay.",
"Ihain."
]
},

{
name:"Ginataang Alimasag",
image:"crab-in.jpg",
description:"Sweet crab gently simmered in creamy coconut milk with vegetables.",

ingredients:[
"crab",
"gata",
"sitaw"
],

steps:[
"Igisa.",
"Ilagay alimango.",
"Ibuhos gata.",
"Ihain."
]
},

{
name:"Tuna Sisig",
image:"tuna sig.jpg",
description:"Savory tuna sisig tossed with onions and chilies for quick comfort.",

ingredients:[
"tuna",
"sibuyas",
"sili"
],

steps:[
"Igisa.",
"Ihalo tuna.",
"Timplahan.",
"Ihain."
]
},

{
name:"Fish Sinigang",
image:"sinigang bangus.jpg",
description:"Tender fish cooked in a bright sour soup with garden vegetables.",

ingredients:[
"fish",
"gulay",
"sinigang mix"
],

steps:[
"Pakuluan.",
"Ilagay isda.",
"Idagdag gulay.",
"Ihain."
]
},

{
name:"Tempura",
image:"tempura.jpg",
description:"Lightly battered shrimp fried crisp for a delicate seafood treat.",

ingredients:[
"shrimp",
"flour",
"egg"
],

steps:[
"Balutin.",
"Iprito.",
"Ihain."
]
}
],


/* =========================
DESSERTS
========================= */

desserts:[

{
name:"Leche Flan",
image:"leche-flan.jpg",
description:"Silky caramel custard steamed into a rich Filipino celebration treat.",

ingredients:[
"egg",
"milk",
"sugar"
],

steps:[
"Gumawa caramel.",
"I-steam.",
"Palamigin."
]
},

{
name:"Halo Halo",
image:"halo halo.jpg",
description:"A colorful icy dessert layered with sweet fruits, milk, and treats.",

ingredients:[
"ice",
"milk",
"fruits"
],

steps:[
"Ilagay ingredients.",
"Durugin yelo.",
"Ihain."
]
},

{
name:"Mango Float",
image:"mango-float.jpg",
description:"Chilled layers of ripe mango, cream, and soft graham crackers.",

ingredients:[
"mango",
"cream",
"graham"
],

steps:[
"Layer.",
"Palamigin."
]
},

{
name:"Buko Pandan",
image:"buko-pandan.jpg",
description:"Cool young coconut and pandan jelly folded into sweet cream.",

ingredients:[
"buko",
"cream"
],

steps:[
"Haluin.",
"Palamigin."
]
},

{
name:"Bibingka",
image:"bibkass.jpg",
description:"Soft rice cake baked warm for a fragrant and comforting merienda.",

ingredients:[
"rice flour",
"egg"
],

steps:[
"Ihalo.",
"I-bake."
]
},

{
name:"Cassava Cake",
image:"cassava-cake.jpg",
description:"Chewy cassava cake enriched with coconut milk and a golden top.",

ingredients:[
"cassava",
"gata",
"asukal"
],

steps:[
"Haluin.",
"I-bake.",
"Ihain."
]
},

{
name:"Turon",
image:"turonjpg.jpg",
description:"Caramelized banana spring rolls with sweet jackfruit inside.",

ingredients:[
"saging",
"langka",
"wrapper"
],

steps:[
"Ibalot.",
"Iprito.",
"Ihain."
]
},

{
name:"Puto",
image:"puto.jpg",
description:"Soft steamed rice cakes served warm as a classic Filipino snack.",

ingredients:[
"flour",
"asukal",
"itlog"
],

steps:[
"Haluin.",
"I-steam.",
"Ihain."
]
},

{
name:"Kutsinta",
image:"kuts.jpg",
description:"Chewy amber rice cakes with a gently sweet, comforting bite.",

ingredients:[
"flour",
"asukal",
"annatto"
],

steps:[
"Haluin.",
"I-steam.",
"Ihain."
]
},

{
name:"Ube Halaya",
image:"ube-halaya-t-.jpg",
description:"Creamy purple yam jam slowly cooked until smooth and luscious.",

ingredients:[
"ube",
"gatas",
"asukal"
],

steps:[
"Haluin.",
"Lutuin.",
"Ihain."
]
}
],


/* =========================
DRINKS
========================= */

drinks:[

{
name:"Buko Juice",
image:"buko-juice.jpg",
description:"Refreshing young coconut water served chilled with tender buko strips.",

ingredients:[
"buko",
"ice"
],

steps:[
"Buksan.",
"Ihain."
]
},

{
name:"Calamansi Juice",
image:"calamansijuice.jpg",
description:"Zesty calamansi cooler balancing citrus brightness with sweetness.",

ingredients:[
"calamansi",
"water"
],

steps:[
"Pigain.",
"Ihain."
]
},

{
name:"Iced Tea",
image:"Iced-Tea.jpg",
description:"Freshly brewed tea poured over ice for an easy cooling sip.",

ingredients:[
"tea",
"ice"
],

steps:[
"Pakuluan.",
"Ihain."
]
},

{
name:"Mango Shake",
image:"Mango-Shake.jpeg",
description:"Thick and creamy mango shake blended from ripe tropical fruit.",

ingredients:[
"mango",
"milk"
],

steps:[
"I-blend.",
"Ihain."
]
},

{
name:"Fruit Punch",
image:"Fruit-Punch.jpg",
description:"A festive chilled fruit drink bursting with bright tropical sweetness.",

ingredients:[
"juice",
"fruits"
],

steps:[
"Haluin.",
"Ihain."
]
}

],


/* =========================
PASTA
========================= */

pasta:[

{
name:"Spaghetti",
image:"spaghett.jpg",
description:"Sweet-style Filipino spaghetti with hearty meat sauce and cheese.",

ingredients:[
"spaghetti noodles",
"ground pork",
"hotdog",
"tomato sauce",
"cheese"
],

steps:[
"Pakuluan noodles.",
"Igisa karne.",
"Ilagay sauce.",
"Ihalo noodles.",
"Ihain."
]
},

{
name:"Carbonara",
image:"carbonara.png",
description:"Creamy pasta tossed with smoky bacon and a generous cheese finish.",

ingredients:[
"pasta",
"cream",
"bacon",
"cheese"
],

steps:[
"Pakuluan pasta.",
"Iprito bacon.",
"Ilagay cream.",
"Ihalo pasta.",
"Ihain."
]
},

{
name:"Mac and Cheese",
image:"baked-mac-and-cheese.jpg",
description:"Comforting macaroni coated in smooth, rich, cheesy goodness.",

ingredients:[
"macaroni",
"cheese",
"milk"
],

steps:[
"Pakuluan macaroni.",
"Gawin cheese sauce.",
"Ihalo.",
"Ihain."
]
},

{
name:"Tuna Pasta",
image:"tuna-pasta.jpg",
description:"Creamy garlic pasta tossed with savory tuna for an easy meal.",

ingredients:[
"pasta",
"tuna",
"garlic",
"cream"
],

steps:[
"Pakuluan pasta.",
"Igisa bawang.",
"Ilagay tuna.",
"Ihalo pasta.",
"Ihain."
]
},

{
name:"Baked Mac",
image:"aked-Macaroni-and-Cheese.jpg",
description:"Oven-baked macaroni layered with meaty sauce and melted cheese.",

ingredients:[
"macaroni",
"ground beef",
"cheese",
"milk"
],

steps:[
"Pakuluan macaroni.",
"Lutuin sauce.",
"Ilagay cheese.",
"I-bake.",
"Ihain."
]
}

],


/* =========================
NOODLES
========================= */

noodles:[

{
name:"Pancit Bihon",
image:"Pancit-Bihon.jpg",
description:"Thin rice noodles stir-fried with chicken and crisp vegetables.",

ingredients:[
"bihon",
"carrot",
"repolyo",
"soy sauce",
"chicken"
],

steps:[
"Igisa bawang.",
"Ilagay manok.",
"Idagdag gulay.",
"Ihalo bihon.",
"Ihain."
]
},

{
name:"Pancit Canton",
image:"canton.jpg",
description:"Springy egg noodles tossed with shrimp and colorful vegetables.",

ingredients:[
"canton noodles",
"shrimp",
"carrot",
"repolyo"
],

steps:[
"Igisa rekado.",
"Ilagay karne.",
"Ihalo noodles.",
"Timplahan.",
"Ihain."
]
},

{
name:"Palabok",
image:"palabok.jpg",
description:"Rice noodles topped with savory shrimp sauce, egg, and crunch.",

ingredients:[
"rice noodles",
"shrimp sauce",
"itlog",
"chicharon"
],

steps:[
"Pakuluan noodles.",
"Gawin sauce.",
"Ilagay toppings.",
"Ihain."
]
},

{
name:"Sotanghon Guisado",
image:"sotanghons.jpg",
description:"Silky glass noodles sauteed with chicken and tender vegetables.",

ingredients:[
"sotanghon",
"chicken",
"carrot",
"repolyo"
],

steps:[
"Igisa bawang.",
"Ilagay manok.",
"Ihalo sotanghon.",
"Timplahan.",
"Ihain."
]
},

{
name:"Lomi",
image:"pork-lomi.jpg",
description:"Thick egg noodles in a warm, hearty broth loaded with comfort.",

ingredients:[
"egg noodles",
"itlog",
"gulay",
"karne"
],

steps:[
"Pakuluan sabaw.",
"Ilagay noodles.",
"Idagdag gulay.",
"Timplahan.",
"Ihain."
]
}

],

};

// =========================
// ELEMENTS
// =========================

const recipeContainer =
document.getElementById("recipeContainer");

const searchInput =
document.getElementById("searchInput");

const liveSearchResults =
document.getElementById("liveSearchResults");

const pagination =
document.getElementById("pagination");

const categoryButtons =
document.querySelectorAll(".category-buttons button");

const logoTrigger = document.getElementById("logoTrigger");
const holdProgress = document.querySelector(".hold-progress");
const adminLoginModal = document.getElementById("adminLoginModal");
const adminLoginForm = document.getElementById("adminLoginForm");
const closeAdminLogin = document.getElementById("closeAdminLogin");
const adminUsername = document.getElementById("adminUsername");
const adminPassword = document.getElementById("adminPassword");
const togglePassword = document.getElementById("togglePassword");
const adminLoginError = document.getElementById("adminLoginError");


// =========================
// SETTINGS
// =========================

const recipesPerPage = 10;
const STORAGE_KEY = "sariSaloRecipes";
const STORAGE_VERSION_KEY = "sariSaloRecipesVersion";
const STORAGE_VERSION = "2";
const AUTH_KEY = "sariSaloAdminAuth";
const ADMIN_USERNAME = "sarisalo@2026";
const ADMIN_PASSWORD = "admin@2026";
const HOLD_DURATION = 3000;

let currentPage = 1;
let currentCategory = "All";
let currentSearch = "";
let allRecipes = [];
let uploadedImage = "";
let holdTimer = null;
let holdStartedAt = 0;


// =========================
// CREATE CARD
// =========================

function createRecipeCard(recipe){

const description =
recipe.description || "A flavorful Filipino favorite perfect for any meal.";

const meta = `
<div class="recipe-meta">
    <span>${recipe.category || "Filipino"}</span>
    <span>${recipe.time || "30 min"}</span>
    <span>${recipe.difficulty || "Easy"}</span>
</div>`;

const adminActions = "";

return `
<div class="recipe-card">

    <img src="${recipe.image}" alt="${recipe.name}">

    <div class="recipe-info">

        <h3>${recipe.name}</h3>

        <p class="recipe-description">${description}</p>

        ${meta}

        <button onclick='viewRecipe(${JSON.stringify(recipe)})'>
            View Recipe
        </button>

        ${adminActions}

    </div>

</div>
`;
}


// =========================
// GET ALL RECIPES
// =========================

function getAllRecipes(){

const savedRecipes = loadSavedRecipes();

if(savedRecipes.length > 0){
allRecipes = savedRecipes;
return;
}

allRecipes = [];

for(const [category, categoryRecipes] of Object.entries(recipes)){
    const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

    categoryRecipes.forEach((recipe, index)=>{
        allRecipes.push(normalizeRecipe({
            ...recipe,
            id: createRecipeId(categoryName, recipe.name, index),
            category: categoryName
        }));
    });
}

saveRecipes();

}

function createRecipeId(category, name, index){
return `${category}-${name}-${index}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeRecipe(recipe){
const professionalRecipe = professionalizeRecipe(recipe);

return {
    id: recipe.id || `recipe-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: recipe.name || "Untitled Recipe",
    image: recipe.image || "logo.png",
    description: professionalRecipe.description,
    ingredients: professionalRecipe.ingredients,
    steps: professionalRecipe.steps,
    category: recipe.category || "Vegetables",
    time: recipe.time || professionalRecipe.time,
    difficulty: recipe.difficulty || professionalRecipe.difficulty,
    rating: Number(recipe.rating || 4.8)
};
}

function professionalizeRecipe(recipe){
const category = recipe.category || "Filipino Dish";
const rawIngredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
const ingredients = rawIngredients.length > 0
    ? rawIngredients.map(addMeasurementToIngredient)
    : getDefaultMeasuredIngredients(recipe.name, category);

const rawSteps = Array.isArray(recipe.steps) ? recipe.steps : [];
const stepsAreTooShort = rawSteps.length < 5 || rawSteps.some(step => step.trim().split(/\s+/).length < 6);
const steps = stepsAreTooShort
    ? buildProfessionalSteps(recipe.name, category, ingredients)
    : rawSteps.map(improveStepText);

return {
    description: recipe.description || `A well-balanced ${category.toLowerCase()} recipe with clear measurements and beginner-friendly cooking steps.`,
    ingredients,
    steps,
    time: recipe.time || estimateCookingTime({ steps }),
    difficulty: recipe.difficulty || getDifficulty(category, steps.length)
};
}

function addMeasurementToIngredient(ingredient){
const text = String(ingredient).trim();
if(hasMeasurement(text)) return text;

const key = text.toLowerCase();
const measurements = {
    "bawang":"4 cloves garlic, minced",
    "garlic":"4 cloves garlic, minced",
    "sibuyas":"1 medium onion, sliced",
    "onion":"1 medium onion, sliced",
    "kamatis":"2 medium tomatoes, chopped",
    "tomato":"2 medium tomatoes, chopped",
    "chicken":"500g chicken, cut into serving pieces",
    "1 kilo chicken":"1 kg chicken, cut into serving pieces",
    "pork":"500g pork, cut into bite-size pieces",
    "250g pork":"250g pork belly, sliced",
    "pork belly":"700g pork belly",
    "shrimp":"500g shrimp, cleaned",
    "fish":"600g fish, cleaned and sliced",
    "bangus":"1 large bangus, cleaned",
    "crab":"2 large crabs, cleaned and halved",
    "squid":"500g squid, cleaned and sliced into rings",
    "talong":"2 medium eggplants",
    "1 talong":"1 large eggplant, sliced",
    "ampalaya":"1 medium bitter melon, sliced",
    "1 ampalaya":"1 medium bitter melon, sliced",
    "kalabasa":"2 cups squash, cubed",
    "1 kalabasa":"2 cups squash, cubed",
    "sitaw":"1 cup string beans, cut into 2-inch pieces",
    "okra":"1 cup okra, trimmed",
    "pechay":"2 bunches pechay, trimmed",
    "kangkong":"2 bunches kangkong, cleaned",
    "dahon ng gabi":"3 cups dried taro leaves",
    "malunggay":"1 cup malunggay leaves",
    "repolyo":"2 cups cabbage, sliced",
    "carrot":"1 medium carrot, sliced",
    "broccoli":"1 cup broccoli florets",
    "beans":"1 cup green beans, sliced",
    "wrapper":"12 pieces lumpia wrappers",
    "itlog":"2 large eggs",
    "egg":"2 large eggs",
    "flour":"1 cup all-purpose flour",
    "rice flour":"1 cup rice flour",
    "asukal":"1/2 cup sugar",
    "sugar":"1/2 cup sugar",
    "asin":"1 tsp salt",
    "paminta":"1/2 tsp ground black pepper",
    "pepper":"1/2 tsp ground black pepper",
    "soy sauce":"1/4 cup soy sauce",
    "toyo":"1/4 cup soy sauce",
    "suka":"1/4 cup vinegar",
    "vinegar":"1/4 cup vinegar",
    "bagoong":"2 tbsp bagoong alamang",
    "gata":"2 cups coconut milk",
    "sili":"2 red chilies, sliced",
    "curry powder":"2 tbsp curry powder",
    "potato":"2 medium potatoes, cubed",
    "papaya":"2 cups green papaya, sliced",
    "dahon ng sili":"1 cup chili leaves",
    "luya":"1 thumb-size ginger, sliced",
    "hot sauce":"1/3 cup hot sauce",
    "butter":"3 tbsp butter",
    "chicken wings":"700g chicken wings",
    "chicken breast":"500g chicken breast fillets",
    "pineapple":"1 cup pineapple chunks",
    "bell pepper":"1 medium bell pepper, sliced",
    "tomato sauce":"1 cup tomato sauce",
    "sinigang mix":"1 packet tamarind sinigang mix",
    "dugo":"1 cup pork blood",
    "banana ketchup":"1/2 cup banana ketchup",
    "calamansi":"6 pieces calamansi, juiced",
    "ice":"2 cups crushed ice",
    "milk":"1 cup evaporated milk",
    "cream":"2 cups all-purpose cream",
    "mango":"2 ripe mangoes, sliced",
    "graham":"2 cups crushed graham crackers",
    "buko":"2 cups young coconut strips",
    "cassava":"4 cups grated cassava",
    "saging":"6 ripe saba bananas",
    "langka":"1/2 cup jackfruit strips",
    "annatto":"1 tbsp annatto powder",
    "ube":"500g grated purple yam",
    "water":"4 cups cold water",
    "tea":"4 black tea bags",
    "juice":"3 cups pineapple juice",
    "fruits":"2 cups mixed fruit cocktail",
    "spaghetti noodles":"500g spaghetti noodles",
    "ground pork":"500g ground pork",
    "hotdog":"5 pieces hotdog, sliced",
    "cheese":"1 cup grated cheese",
    "pasta":"500g pasta",
    "bacon":"200g bacon, chopped",
    "macaroni":"500g elbow macaroni",
    "ground beef":"500g ground beef",
    "tuna":"2 cans tuna, drained",
    "bihon":"400g bihon noodles",
    "canton noodles":"400g canton noodles",
    "rice noodles":"400g rice noodles",
    "shrimp sauce":"2 cups palabok sauce",
    "chicharon":"1/2 cup crushed chicharon",
    "sotanghon":"250g sotanghon noodles",
    "egg noodles":"500g fresh egg noodles",
    "gulay":"2 cups mixed vegetables",
    "karne":"300g sliced meat"
};

return measurements[key] || `1 cup ${text}`;
}

function hasMeasurement(text){
return /(\d|\/|cup|cups|tbsp|tsp|kg|g|ml|liter|litre|piece|pieces|clove|cloves|bunch|bunches|can|cans|packet|medium|large|small)/i.test(text);
}

function getDefaultMeasuredIngredients(name, category){
return [
    "2 tbsp cooking oil",
    "4 cloves garlic, minced",
    "1 medium onion, sliced",
    category === "Seafood" ? "500g seafood, cleaned" : "500g main ingredient, prepared",
    "2 cups water or broth",
    "1 tbsp soy sauce",
    "1 tsp salt",
    "1/2 tsp ground black pepper"
];
}

function improveStepText(step){
const cleanStep = String(step).trim();
if(cleanStep.split(/\s+/).length >= 6) return cleanStep;
return `${cleanStep} until the ingredient is cooked evenly and the flavor is fully developed.`;
}

function buildProfessionalSteps(name, category, ingredients){
const mainIngredient = ingredients.find(item => /chicken|pork|shrimp|fish|bangus|crab|squid|beef|tuna|vegetable|eggplant|noodle|pasta|mango|buko|cassava|ube/i.test(item)) || ingredients[0];

if(["Desserts", "Drinks"].includes(category)){
    return [
        `Prepare all ingredients for ${name} and measure them before starting.`,
        "Combine the main ingredients in a clean bowl or blender, then mix until evenly incorporated.",
        "Add the sweetener or milk gradually while tasting so the flavor stays balanced.",
        "Chill the mixture for at least 30 minutes, or blend with ice if serving as a cold drink.",
        `Transfer the ${name} to serving glasses or a dish and garnish before serving.`
    ];
}

if(["Pasta", "Noodles"].includes(category)){
    return [
        "Bring a large pot of water to a boil, then cook the noodles until tender but still firm.",
        "Drain the noodles and set aside, reserving 1/2 cup of the cooking water for the sauce.",
        "Heat oil in a pan over medium heat, then saute garlic and onion until fragrant and translucent.",
        `Add ${mainIngredient} and cook until lightly browned or heated through.`,
        "Pour in the sauce ingredients and simmer for 5-8 minutes until slightly thickened.",
        "Add the noodles and toss gently until every strand is coated with sauce.",
        `Season to taste, transfer the ${name} to a serving plate, and serve warm.`
    ];
}

return [
    `Prepare the ingredients for ${name}; wash, slice, and measure everything before cooking.`,
    "Heat cooking oil in a pan over medium heat, then saute garlic until light golden and fragrant.",
    "Add onion and tomatoes, then cook for 2-3 minutes until softened.",
    `Add ${mainIngredient} and cook for 5-7 minutes, stirring occasionally, until lightly browned.`,
    "Pour in the liquid seasonings and water or broth, then bring the mixture to a gentle boil.",
    "Lower the heat, cover the pan, and simmer until the main ingredient becomes tender.",
    "Add the vegetables or remaining ingredients and cook just until tender but not overdone.",
    "Season with salt and pepper, taste the sauce, then adjust seasoning as needed.",
    `Transfer the ${name} to a serving bowl and serve hot with steamed rice.`
];
}

function getDifficulty(category, stepCount){
if(["Drinks", "Desserts"].includes(category) && stepCount <= 5) return "Easy";
if(stepCount >= 8) return "Medium";
return "Easy";
}

function estimateCookingTime(recipe){
const count = (recipe.steps || []).length;
if(count <= 3) return "20 min";
if(count <= 6) return "35 min";
return "50 min";
}

function loadSavedRecipes(){
try{
    const savedVersion = localStorage.getItem(STORAGE_VERSION_KEY);
    if(savedVersion !== STORAGE_VERSION){
        localStorage.removeItem(STORAGE_KEY);
        localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
        return [];
    }

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.map(normalizeRecipe) : [];
}catch(error){
    console.warn("Recipe storage could not be loaded.", error);
    return [];
}
}

function saveRecipes(){
localStorage.setItem(STORAGE_KEY, JSON.stringify(allRecipes.map(normalizeRecipe)));
localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
}


// =========================
// FILTER RECIPES
// =========================

function getFilteredRecipes(){

return allRecipes.filter(recipe=>{
const matchesCategory =
currentCategory === "All" || recipe.category === currentCategory;

if(!matchesCategory) return false;

if(currentSearch === "") return true;

const searchableText =
`${recipe.name} ${recipe.category}`.toLowerCase();

return searchableText
    .split(/\s+/)
    .some(word => word.startsWith(currentSearch));
});

}


// =========================
// DISPLAY RECIPES
// =========================

function renderRecipes(){

const filteredRecipes = getFilteredRecipes();
const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / recipesPerPage));

currentPage = Math.min(Math.max(currentPage, 1), totalPages);

const start = (currentPage - 1) * recipesPerPage;
const end = start + recipesPerPage;
const paginatedRecipes = filteredRecipes.slice(start, end);

if(paginatedRecipes.length === 0){
recipeContainer.innerHTML =
`<p class="empty-recipes">No recipes found. Try another category or search.</p>`;
}else{
recipeContainer.innerHTML = paginatedRecipes
    .map(recipe => createRecipeCard(recipe))
    .join("");
}

renderPagination(filteredRecipes.length);

}


// =========================
// PAGINATION
// =========================

function renderPagination(totalItems){

pagination.innerHTML = "";

const totalPages =
Math.ceil(totalItems / recipesPerPage);

pagination.hidden = totalItems === 0;

if(totalItems === 0) return;

if(totalPages === 1){
pagination.innerHTML = `
<button class="page-nav" disabled aria-label="Previous page">Previous</button>
<span class="page-status" aria-current="page">Page 1 of 1</span>
<button class="page-nav" disabled aria-label="Next page">Next</button>`;
return;
}

const visiblePages = getVisiblePages(totalPages);

// PREV
pagination.innerHTML += `
<button class="page-nav" onclick="changePage(${currentPage - 1})"
${currentPage === 1 ? "disabled" : ""} aria-label="Previous page">Previous</button>`;


// PAGE NUMBERS AND ELLIPSES
visiblePages.forEach(page=>{
if(page === "..."){
pagination.innerHTML += `<span class="page-ellipsis" aria-hidden="true">&hellip;</span>`;
return;
}

pagination.innerHTML += `
<button onclick="changePage(${page})"
class="${currentPage === page ? 'active-page' : ''}"
${currentPage === page ? 'aria-current="page"' : ""}>
${page}
</button>`;
});


// NEXT
pagination.innerHTML += `
<button class="page-nav" onclick="changePage(${currentPage + 1})"
${currentPage === totalPages ? "disabled" : ""} aria-label="Next page">Next</button>`;

}


function getVisiblePages(totalPages){

if(totalPages <= 5){
return Array.from({ length: totalPages }, (_, index) => index + 1);
}

if(currentPage <= 3){
return [1, 2, 3, "...", totalPages];
}

if(currentPage >= totalPages - 2){
return [1, "...", totalPages - 2, totalPages - 1, totalPages];
}

return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];

}


// =========================
// CHANGE PAGE
// =========================

function changePage(page){

const totalPages =
Math.ceil(getFilteredRecipes().length / recipesPerPage);

if(page < 1 || page > totalPages || page === currentPage) return;

currentPage = page;

renderRecipes();

recipeContainer.scrollIntoView({ behavior: "smooth", block: "start" });

}


// =========================
// CHANGE CATEGORY
// =========================

function changeCategory(category){

currentCategory = category;
currentPage = 1;

categoryButtons.forEach(button=>{
const selected = button.dataset.category === category;
button.classList.toggle("active", selected);
button.setAttribute("aria-pressed", selected);
});

renderRecipes();

}


// =========================
// VIEW RECIPE
// =========================

function getRecipeCategory(recipe){

if(recipe.category) return recipe.category;

for(const [category, categoryRecipes] of Object.entries(recipes)){
const match = categoryRecipes.some(item =>
item.name === recipe.name && item.image === recipe.image
);

if(match){
return category.charAt(0).toUpperCase() + category.slice(1);
}
}

return "Filipino Dish";

}

function viewRecipe(recipe){

closeRecipe();

const category = getRecipeCategory(recipe);

const ingredients = recipe.ingredients.map(item => `
<li>
    <span class="ingredient-check" aria-hidden="true">&#10003;</span>
    <span>${item}</span>
</li>
`).join("");

const steps = recipe.steps.map((step, index) => `
<li>
    <span class="step-number">${index + 1}</span>
    <p>${step}</p>
</li>
`).join("");

const tips = recipe.tips ? `
<section class="modal-panel recipe-tips">
    <h2>Serving Suggestion</h2>
    <p>${Array.isArray(recipe.tips) ? recipe.tips.join(" ") : recipe.tips}</p>
</section>
` : "";

document.body.insertAdjacentHTML(
"beforeend",
`
<div class="recipe-modal" onclick="closeRecipeOnOverlay(event)">
    <article class="recipe-modal-content" role="dialog" aria-modal="true"
    aria-labelledby="modalRecipeTitle">
        <button class="close-btn" type="button" onclick="closeRecipe()"
        aria-label="Close recipe details">&times;</button>

        <div class="modal-layout">
            <div class="modal-summary">
                <div class="modal-image-wrap">
                    <img src="${recipe.image}" alt="${recipe.name}" class="modal-image">
                    <span class="recipe-badge">${category}</span>
                </div>

                <div class="modal-title-block">
                    <p class="modal-eyebrow">Sari-Salo Recipe</p>
                    <h1 id="modalRecipeTitle">${recipe.name}</h1>
                    <p class="modal-description">
                        A comforting Filipino favorite made for sharing around the table.
                    </p>
                </div>

                <div class="recipe-facts" aria-label="Recipe details">
                    <div>
                        <strong>${recipe.ingredients.length}</strong>
                        <span>Ingredients</span>
                    </div>
                    <div>
                        <strong>${recipe.steps.length}</strong>
                        <span>Steps</span>
                    </div>
                    <div>
                        <strong>${recipe.time || "30 min"}</strong>
                        <span>Cooking Time</span>
                    </div>
                    <div>
                        <strong>${recipe.difficulty || "Easy"}</strong>
                        <span>Difficulty</span>
                    </div>
                </div>
            </div>

            <div class="modal-details">
                <section class="modal-panel ingredients-panel">
                    <h2>Ingredients</h2>
                    <ul>${ingredients}</ul>
                </section>

                <section class="modal-panel steps-panel">
                    <h2>Cooking Steps</h2>
                    <ol>${steps}</ol>
                </section>

                ${tips}
            </div>
        </div>
    </article>
</div>
`
);

document.body.classList.add("modal-open");
document.querySelector(".recipe-modal .close-btn").focus();

}


// =========================
// CLOSE MODAL
// =========================

function closeRecipeOnOverlay(event){

if(event.target.classList.contains("recipe-modal")){
closeRecipe();
}

}

function closeRecipe(){

const modal = document.querySelector(".recipe-modal");
if(modal) modal.remove();
document.body.classList.remove("modal-open");

}


// =========================
// LIVE SEARCH
// =========================

function liveSearch(){

const input =
searchInput.value.toLowerCase().trim();

currentSearch = input;
currentPage = 1;
renderRecipes();

liveSearchResults.innerHTML = "";

if(input === ""){
liveSearchResults.style.display = "none";
return;
}

const matches = getFilteredRecipes();

matches.forEach(recipe=>{
liveSearchResults.innerHTML += `
<div class="live-search-item"
onclick='goToRecipe(${JSON.stringify(recipe.name)})'>

    <img src="${recipe.image}">
    <div>
        <h4>${recipe.name}</h4>
        <p>Click to view</p>
    </div>

</div>
`;
});

liveSearchResults.style.display = "block";

if(matches.length === 0){
liveSearchResults.innerHTML =
`<div class="no-result">No recipe found 😢</div>`;
}

}


// =========================
// GO TO RECIPE
// =========================

function goToRecipe(recipeName){

const recipe = allRecipes.find(item => item.name === recipeName);
if(recipe) viewRecipe(recipe);

liveSearchResults.style.display = "none";
searchInput.value = "";
currentSearch = "";
currentPage = 1;
renderRecipes();

}


// =========================
// SECRET ADMIN ACCESS
// =========================

function isAdminLoggedIn(){
return sessionStorage.getItem(AUTH_KEY) === "true" ||
    localStorage.getItem(AUTH_KEY) === "true";
}

function startLogoHold(event){
event.preventDefault();

if(isAdminLoggedIn()){
window.location.href = "admin.html";
return;
}

holdStartedAt = Date.now();

holdTimer = setTimeout(()=>{
    cancelLogoHold();
    openAdminLogin();
}, HOLD_DURATION);
}

function cancelLogoHold(){
clearTimeout(holdTimer);
holdTimer = null;
holdStartedAt = 0;
}

function openAdminLogin(){
if(!adminLoginModal) return;
adminLoginModal.hidden = false;
document.body.classList.add("modal-open");
adminLoginError.textContent = "";
adminLoginForm.reset();
adminPassword.type = "password";
resetPasswordToggle();
setTimeout(()=>adminUsername.focus(), 50);
}

function closeAdminLoginModal(){
if(!adminLoginModal) return;
adminLoginModal.hidden = true;
document.body.classList.remove("modal-open");
adminLoginError.textContent = "";
}

function showAdminDashboard(){
window.location.href = "admin.html";
}

function hideAdminDashboard(){
sessionStorage.removeItem(AUTH_KEY);
localStorage.removeItem(AUTH_KEY);
}

function protectAdminRoute(){
if(location.hash === "#admin" && !isAdminLoggedIn()){
    history.replaceState(null, "", location.pathname);
    openAdminLogin();
}
}


// =========================
// ADMIN CRUD
// =========================

function renderAdminDashboard(){
if(!isAdminLoggedIn()) return;

const adminQuery = (adminRecipeSearch.value || "").toLowerCase().trim();
const visibleRecipes = allRecipes.filter(recipe =>
    `${recipe.name} ${recipe.category} ${recipe.difficulty}`.toLowerCase().includes(adminQuery)
);

totalRecipesStat.textContent = allRecipes.length;
totalCategoriesStat.textContent = new Set(allRecipes.map(recipe => recipe.category)).size;
quickRecipesStat.textContent = allRecipes.filter(recipe => parseInt(recipe.time, 10) <= 30).length;

adminRecipeList.innerHTML = visibleRecipes.map(recipe => `
<article class="admin-recipe-item">
    <img src="${recipe.image}" alt="${recipe.name}">
    <div>
        <h4>${recipe.name}</h4>
        <p>${recipe.category} | ${recipe.time} | ${recipe.difficulty}</p>
    </div>
    <div class="admin-item-actions">
        <button class="admin-edit" type="button" onclick='editRecipe(${JSON.stringify(recipe.id)})'>Edit</button>
        <button class="admin-delete" type="button" onclick='deleteRecipe(${JSON.stringify(recipe.id)})'>Delete</button>
    </div>
</article>
`).join("") || `<p class="empty-recipes">No saved recipe matches your search.</p>`;
}

function resetRecipeForm(){
recipeForm.reset();
recipeIdInput.value = "";
uploadedImage = "";
imagePreview.src = "logo.png";
recipeRatingInput.value = "4.8";
recipeFormTitle.textContent = "Add New Recipe";
}

function getLines(value){
return value
    .split("\n")
    .map(item => item.trim())
    .filter(Boolean);
}

function handleRecipeSubmit(event){
event.preventDefault();

const existingId = recipeIdInput.value;
const existingRecipe = allRecipes.find(recipe => recipe.id === existingId);
const ingredients = getLines(recipeIngredientsInput.value);

if(ingredients.some(ingredient => !hasMeasurement(ingredient))){
    alert("Every ingredient must include a measurement, like 1 tbsp, 2 cups, 500g, or 3 cloves.");
    recipeIngredientsInput.focus();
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
    steps: getLines(recipeStepsInput.value)
});

if(existingRecipe){
    allRecipes = allRecipes.map(item => item.id === recipe.id ? recipe : item);
}else{
    allRecipes.unshift(recipe);
}

saveRecipes();
resetRecipeForm();
renderRecipes();
renderAdminDashboard();
}

function editRecipe(id){
if(!isAdminLoggedIn()) return openAdminLogin();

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
recipeFormTitle.textContent = `Edit ${recipe.name}`;
showAdminDashboard();
}

function deleteRecipe(id){
if(!isAdminLoggedIn()) return openAdminLogin();

const recipe = allRecipes.find(item => item.id === id);
if(!recipe) return;

if(!confirm(`Delete "${recipe.name}" from Sari-Salo Recipes?`)) return;

allRecipes = allRecipes.filter(item => item.id !== id);
saveRecipes();
resetRecipeForm();
renderRecipes();
renderAdminDashboard();
}


// =========================
// EVENTS
// =========================

if(searchInput){
searchInput.addEventListener("input", liveSearch);
}

document.addEventListener("keydown",(e)=>{
if(e.key === "Escape"){
closeRecipe();
closeAdminLoginModal();
cancelLogoHold();
}
});

document.addEventListener("click",(e)=>{
const box = document.querySelector(".nav-search");
if(box && liveSearchResults && !box.contains(e.target)){
liveSearchResults.style.display = "none";
}
});

if(logoTrigger){
logoTrigger.addEventListener("mousedown", startLogoHold);
logoTrigger.addEventListener("touchstart", startLogoHold, { passive:false });
["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(eventName=>{
logoTrigger.addEventListener(eventName, cancelLogoHold);
});
}

if(adminLoginModal){
adminLoginModal.addEventListener("click",(event)=>{
if(event.target === adminLoginModal) closeAdminLoginModal();
});
}

if(closeAdminLogin){
closeAdminLogin.addEventListener("click", closeAdminLoginModal);
}

function resetPasswordToggle(){
if(!togglePassword || !adminPassword) return;

adminPassword.type = "password";
togglePassword.classList.remove("is-visible", "fa-eye-slash");
togglePassword.classList.add("fa-eye");
}

function updatePasswordToggleVisibility(){
if(!togglePassword || !adminPassword) return;

const hasPassword = adminPassword.value.trim().length > 0;

if(hasPassword){
    togglePassword.classList.add("is-visible");
    return;
}

resetPasswordToggle();
}

if(togglePassword && adminPassword){
adminPassword.addEventListener("input", updatePasswordToggleVisibility);

togglePassword.addEventListener("click",()=>{
if(!adminPassword.value) return;

const showPassword = adminPassword.type === "password";
adminPassword.type = showPassword ? "text" : "password";
togglePassword.classList.toggle("fa-eye", !showPassword);
togglePassword.classList.toggle("fa-eye-slash", showPassword);
});
}

if(adminLoginForm){
adminLoginForm.addEventListener("submit",(event)=>{
event.preventDefault();

const validLogin =
adminUsername.value.trim() === ADMIN_USERNAME &&
adminPassword.value === ADMIN_PASSWORD;

if(!validLogin){
    adminLoginError.textContent = "Invalid username or password.";
    adminPassword.focus();
    return;
}

sessionStorage.setItem(AUTH_KEY, "true");
window.location.href = "admin.html";
});
}

window.addEventListener("hashchange", protectAdminRoute);


// =========================
// INIT
// =========================

getAllRecipes();
if(recipeContainer){
renderRecipes();
}
protectAdminRoute();
