/**
 * APP.JS - Lógica Central del Sistema de Recetas
 * Incluye: Base de datos, Buscador, Filtros y Detalle Dinámico.
 */

// 1. BASE DE DATOS DE RECETAS (Dataset)
const recipes = [
    {
        id: 1,
        name: 'Chocotorta',
        category: 'dulce',
        time: '30 min',
        difficulty: 'Fácil',
        img: 'https://imgs.search.brave.com/a-RjCkgEnl0VKD8nn_gMsKUIZLQMMRP_KXBCvEyt6KA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29xdWVzLmNvbS5h/ci93cC1jb250ZW50/L3VwbG9hZHMvMjAy/My8wNy9NaW5pLUNo/b2NvdG9ydGEtNTAw/eDUwMC5qcGc',
        desc: 'El postre argentino más famoso y sencillo de preparar.',
        ingredients: ['Galletitas de chocolate (3 paquetes)', 'Dulce de leche (500g)', 'Queso crema (500g)', 'Leche o café para remojar'],
        steps: ['Mezclar el dulce de leche con el queso crema hasta obtener una mezcla homogénea.', 'Remojar las galletitas en leche o café sin que se rompan.', 'En un molde, intercalar capas de galletitas y la crema preparada.', 'Llevar a la heladera por al menos 4 horas antes de servir.']
    },
    {
        id: 2,
        name: 'Empanadas de Pollo',
        category: 'salado',
        time: '60 min',
        difficulty: 'Media',
        img: 'https://imgs.search.brave.com/YD3NVyV6U0nffzuxZ-BvrFu_BsGokocQfZNoaYFciSo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb2Np/bmVyb3NhcmdlbnRp/bm9zLmNvbS9jb250/ZW50L3JlY2lwZXMv/NTAweDUwMC9lbXBh/bmFkYXMtZGUtcG9s/bG8tZXh0cmEtanVn/b3Nhcy1jb24tc2Fs/c2EtcGljYW50ZS41/MjE1LmpwZw',
        desc: 'Jugosas empanadas criollas rellenas de pollo y especias.',
        ingredients: ['12 tapas de empanadas', '500g de pechuga de pollo', '2 cebollas blancas', '1 pimiento rojo', 'Condimentos: pimentón, comino y sal'],
        steps: ['Picar las cebollas y el pimiento y rehogarlos en una sartén.', 'Agregar el pollo picado y cocinar con los condimentos.', 'Dejar enfriar el relleno para que sea más fácil armarlas.', 'Rellenar las tapas, cerrar con un repulgue y hornear a 200°C hasta dorar.']
    },
    {
        id: 3,
        name: 'Pastel de Papa',
        category: 'salado',
        time: '45 min',
        difficulty: 'Fácil',
        img: 'https://imgs.search.brave.com/wgTCMIgngJPzMEMJuLD0mYqSVOesWLUH595RVhE9cs8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dmlhcGFpcy5jb20u/YXIvcmVzaXplci92/Mi9UT0JSN1RaQlRK/RllCTlZRWEZYUjU1/REIySS5wbmc_cXVh/bGl0eT03NSZzbWFy/dD10cnVlJmF1dGg9/YWM0YTg5ZjIyZjVj/ZWU2MTBiYmVmMGJm/YzJiNTAwOGE0ZmI1/MGZkZTAwMzI4ZjVh/NzkxNGE2MWQxN2E5/Yzk0ZCZ3aWR0aD05/ODAmaGVpZ2h0PTY0/MA',
        desc: 'Un clásico reconfortante de carne picada y puré suave.',
        ingredients: ['500g de carne picada', '1kg de papas', '1 cebolla', '100g de queso rallado'],
        steps: ['Hacer un puré de papas con manteca y leche.', 'Saltear la carne con la cebolla picada.', 'En una fuente, poner la carne y cubrir con el puré.', 'Espolvorear queso y gratinar en el horno.']
    },
    {
        id: 4,
        name: 'Tarta de Jamón y Queso',
        category: 'salado',
        time: '35 min',
        difficulty: 'Fácil',
        img: 'https://imgs.search.brave.com/nwR4ud-7b78vDTNIbjjpH-1YPsT-3UAyDxRtzc2EfJg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cHJpbWVyYWVkaWNp/b24uY29tLmFyL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzA2/L3RhcnRhLWphbW9u/LXF1ZXNvLTY2MHgz/NzUuanBn',
        desc: 'Un clásico rápido y delicioso para cualquier almuerzo.',
        ingredients: ['2 tapas de masa para tarta', '300g de jamón cocido', '400g de queso muzzarella', '3 huevos', 'Pizca de orégano'],
        steps: ['Colocar una tapa de masa en un molde aceitado.', 'Poner una capa de jamón y luego el queso.', 'Batir 2 huevos y verter sobre el relleno.', 'Cerrar con la otra tapa, pincelar con el huevo restante y hornear 25 min.']
    },
    {
        id: 5,
        name: 'Volcán de Chocolate',
        category: 'dulce',
        time: '20 min',
        difficulty: 'Media',
        img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=600',
        desc: 'Postre gourmet con centro líquido irresistible.',
        ingredients: ['100g de chocolate amargo', '100g de manteca', '2 huevos y 2 yemas', '50g de azúcar', '40g de harina'],
        steps: ['Derretir el chocolate con la manteca a baño maría.', 'Batir huevos, yemas y azúcar hasta que estén espumosos.', 'Incorporar el chocolate y luego la harina tamizada.', 'Hornear a 200°C por solo 8-10 minutos en moldes individuales.']
    },
    {
        id: 6,
        name: 'Choco Oreo Clásica',
        category: 'dulce',
        time: '20 min',
        difficulty: 'Media',
        img: 'https://imgs.search.brave.com/LU8LkyTPwoSzr1iRYIhKXYcJ72iNC-l7okbx53rpXrE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4w/LnJlY2V0YXNncmF0/aXMubmV0L2VzL3Bv/c3RzLzYvNi85L2No/b2NvX29yZW9fNzY5/NjZfNjAwLmpwZw',
        desc: ' postre argentino sin horno que alterna capas de galletitas Oreo con una crema dulce.',
        ingredients: ['2 paquetes de galletitas Oreo (aprox. 200g).', '400 gramos de queso crema.', '400 gramos de dulce de leche.', '1 cucharadita de gelatina sin sabor hidratada (opcional, para firmeza).', 'Leche o café tibio para humedecer'],
        steps: ['Bate el queso crema con el dulce de leche hasta obtener una mezcla homogénea.', 'Humedece ligeramente las galletitas Oreo en leche o café. En un molde forrado con film, alterna capas de galletitas y capas de la crema hasta terminar con una capa superior de crema.', ' Refrigera durante al menos 40 minutos o congela por 20 minutos antes de desmoldar.']
    },
];

// 2. FUNCIONES PARA LA PÁGINA DE CATÁLOGO (recetas.html)

/**
 * Renderiza las tarjetas de recetas en el contenedor correspondiente
 */
function displayRecipes(recipeList) {
    const grid = document.getElementById('recipe-grid');
    if (!grid) return; // Si no estamos en recetas.html, salimos

    if (recipeList.length === 0) {
        grid.innerHTML = '<p class="no-results">No se encontraron recetas que coincidan.</p>';
        return;
    }

    grid.innerHTML = recipeList.map(recipe => `
        <article class="recipe-card">
            <img src="${recipe.img}" alt="${recipe.name}" class="recipe-card__img">
            <div class="recipe-card__content">
                <span class="recipe-card__badge">${recipe.category}</span>
                <h3 class="recipe-card__title">${recipe.name}</h3>
                <p class="recipe-card__text">${recipe.desc}</p>
                <a href="receta-detalle.html?id=${recipe.id}" class="btn btn--primary">Ver receta</a>
            </div>
        </article>
    `).join('');
}

/**
 * Inicializa los filtros y el buscador
 */
function initFilters() {
    const searchInput = document.getElementById('search-recipe');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (!searchInput) return;

    // Buscador
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = recipes.filter(r => r.name.toLowerCase().includes(term));
        displayRecipes(filtered);
    });

    // Filtros de categoría
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            const filtered = category === 'all' 
                ? recipes 
                : recipes.filter(r => r.category === category);
            displayRecipes(filtered);
        });
    });
}

// 3. FUNCIONES PARA LA PÁGINA DE DETALLE (receta-detalle.html)

/**
 * Carga los datos de la receta específica basándose en el ID de la URL
 */
function loadRecipeDetail() {
    const params = new URLSearchParams(window.location.search);
    const recipeId = parseInt(params.get('id'));

    if (!recipeId) return;

    const recipe = recipes.find(r => r.id === recipeId);

    if (recipe) {
        // Actualizar elementos de texto e imagen
        document.getElementById('recipe-title').textContent = recipe.name;
        document.getElementById('recipe-img').src = recipe.img;
        document.getElementById('recipe-img').alt = recipe.name;
        document.getElementById('recipe-time').textContent = `⏳ ${recipe.time}`;
        document.getElementById('recipe-difficulty').textContent = `📊 ${recipe.difficulty}`;

        // Renderizar Ingredientes
        const ingredientsList = document.getElementById('ingredients-list');
        ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');

        // Renderizar Pasos
        const stepsList = document.getElementById('steps-list');
        stepsList.innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');
    } else {
        // En caso de que el ID no exista
        const mainContent = document.querySelector('.recipe-detail');
        if(mainContent) mainContent.innerHTML = '<h1>Receta no encontrada</h1><a href="recetas.html">Volver</a>';
    }
}

// 4. FUNCIONES PARA CONTACTO (contacto.html)

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulación de envío exitoso
        alert('¡Gracias por tu mensaje! Te responderemos pronto.');
        form.reset();
    });
}

// 5. INICIALIZADOR GLOBAL (DOM Content Loaded)
document.addEventListener('DOMContentLoaded', () => {
    // Detectar en qué página estamos y ejecutar la lógica necesaria
    initFilters();
    loadRecipeDetail();
    initContactForm();

    // Si hay un grid de recetas (Home o Catálogo), mostrar las iniciales
    if (document.getElementById('recipe-grid')) {
        displayRecipes(recipes);
    }
});