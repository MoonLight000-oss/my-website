// Shared catalog for both pages. Retail prices: final business project, section 4.3.
(function () {
    const catalogURL = document.currentScript.src;
    const categories = [
        {
            "id": "shawarma",
            "name": "Шаурма"
        },
        {
            "id": "snacks",
            "name": "Закуски"
        },
        {
            "id": "drinks",
            "name": "Напитки"
        },
        {
            "id": "seasonal",
            "name": "Сезонные напитки"
        }
    ];
    const products = [
        {
            "id": 1,
            "name": "Стандартная шаурма",
            "category": "shawarma",
            "description": "Курица, огурец, томат и капуста в тонком лаваше с домашним соусом и кетчупом. Знакомое сочетание для обеда между делами.",
            "nutrition": "Масса порции: 331,5 г.",
            "price": 209,
            "image": "img/Стандартная шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 2,
            "name": "Сырная шаурма",
            "category": "shawarma",
            "description": "Шаурма с курицей, овощами и сыром в лаваше. Сырная начинка дополняет мясо и соус, делая вкус мягче и насыщеннее.",
            "nutrition": "Масса порции: 336,5 г.",
            "price": 249,
            "image": "img/Сырная шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 3,
            "name": "Острая шаурма",
            "category": "shawarma",
            "description": "Курица и овощи в лаваше с аджикой и острым соусом. Вариант для тех, кому нравится выразительная острота привычной шаурмы.",
            "nutrition": "Масса порции: 319,5 г.",
            "price": 239,
            "image": "img/Острая шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 4,
            "name": "Протеиновая шаурма",
            "category": "shawarma",
            "description": "Шаурма с курицей, овощами и соусом на греческом йогурте. Альтернатива классическому варианту с другим сочетанием начинки и соуса.",
            "nutrition": "Масса порции: 291,5 г.",
            "price": 259,
            "image": "img/Протеиновая шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 5,
            "name": "Двойная шаурма",
            "category": "shawarma",
            "description": "Двойная порция шаурмы с курицей, овощами и домашним соусом в лаваше. Увеличенная закладка основных ингредиентов для основательного обеда.",
            "nutrition": "Масса порции: 663 г.",
            "price": 419,
            "image": "img/Двойная шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 6,
            "name": "Вегетарианская",
            "category": "shawarma",
            "description": "Овощная шаурма без мяса с соусом на основе авокадо и кунжута. Чеснок и оливковое масло дополняют вкус овощной начинки.",
            "nutrition": "Масса основы: 190 г + соус.",
            "price": 299,
            "image": "img/Вегетарианская шаурма.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 7,
            "name": "Картофель фри",
            "category": "snacks",
            "description": "Горячий картофель фри с солью и соусом на выбор. Самостоятельная закуска или дополнение к шаурме, которым удобно поделиться.",
            "nutrition": "Порция: 110 г.",
            "price": null,
            "image": "img/Фри.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "availabilityNote": "Временно недоступно для заказа",
            "sourceRef": "Первоначальный каталог; розничной цены в итоговом Word нет"
        },
        {
            "id": 8,
            "name": "Наггетсы",
            "category": "snacks",
            "description": "Куриные наггетсы с хрустящей корочкой — закуска к основному заказу. Порцию удобно разделить на несколько небольших кусочков.",
            "nutrition": "Порция: 6 шт., 100 г.",
            "price": null,
            "image": "img/Наггетсы.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "availabilityNote": "Временно недоступно для заказа",
            "sourceRef": "Первоначальный каталог; розничной цены в итоговом Word нет"
        },
        {
            "id": 9,
            "name": "Напиток",
            "category": "drinks",
            "description": "Холодный напиток в формате 450 мл к шаурме или закускам. Удобное дополнение к обеду на месте или заказу с собой.",
            "nutrition": "Формат: 450 мл.",
            "price": null,
            "image": "img/Напиток.png",
            "imageWidth": 1254,
            "imageHeight": 1254,
            "availabilityNote": "Временно недоступно для заказа",
            "sourceRef": "Первоначальный каталог; розничной цены в итоговом Word нет"
        },
        {
            "id": 15,
            "name": "Вода питьевая",
            "category": "drinks",
            "description": "Питьевая вода в формате 0,5 л к еде или отдельно. Со стандартной шаурмой участвует в комбо с общей ценой 249 ₽.",
            "nutrition": "Формат: 0,5 л.",
            "price": 59,
            "image": "img/menu-expansion/drinking-water.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 10,
            "name": "Добрый Кола",
            "category": "drinks",
            "description": "Добрый Кола в формате 0,5 л — напиток к шаурме или закускам. Удобно добавить к основному заказу и взять с собой.",
            "nutrition": "Формат: 0,5 л.",
            "price": 109,
            "image": "img/menu-expansion/dobry-cola.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 11,
            "name": "Черноголовка Кола",
            "category": "drinks",
            "description": "Черноголовка Кола в формате 0,5 л — ещё один вариант напитка к обеду. Выберите её к шаурме или закажите отдельно.",
            "nutrition": "Формат: 0,5 л.",
            "price": 99,
            "image": "img/menu-expansion/chernogolovka-cola.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 12,
            "name": "Evervess Cola",
            "category": "drinks",
            "description": "Evervess Cola в формате 0,5 л для заказа с едой или отдельно. Подойдёт тем, кто предпочитает этот вариант колы к обеду.",
            "nutrition": "Формат: 0,5 л.",
            "price": 109,
            "image": "img/menu-expansion/evervess-cola.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 13,
            "name": "Холодный чай",
            "category": "drinks",
            "description": "Холодный чай в формате 0,5 л — альтернатива коле к основному блюду. Можно добавить к шаурме или взять отдельно с собой.",
            "nutrition": "Формат: 0,5 л.",
            "price": 99,
            "image": "img/menu-expansion/cold-tea.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 14,
            "name": "Pulpy",
            "category": "drinks",
            "description": "Pulpy в формате 0,45 л — напиток к основному блюду или закускам. Выберите его для обеда на месте или заказа с собой.",
            "nutrition": "Формат: 0,45 л.",
            "price": 119,
            "image": "img/menu-expansion/pulpy.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 16,
            "name": "Сок",
            "category": "drinks",
            "description": "Сок в компактном формате 0,2 л — небольшое дополнение к обеду. Добавьте к шаурме, закускам или закажите отдельно.",
            "nutrition": "Формат: 0,2 л.",
            "price": 79,
            "image": "img/menu-expansion/juice.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 17,
            "name": "Чай горячий",
            "category": "drinks",
            "description": "Горячий чай в формате 0,3 л для перерыва между делами. Можно заказать отдельно или дополнить им основное блюдо.",
            "nutrition": "Формат: 0,3 л.",
            "price": 59,
            "image": "img/menu-expansion/hot-tea.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 18,
            "name": "Кофе американо",
            "category": "drinks",
            "description": "Кофе американо в формате 0,25 л для кофейного перерыва. Выберите как самостоятельный напиток или добавьте к заказу с едой.",
            "nutrition": "Формат: 0,25 л.",
            "price": 99,
            "image": "img/menu-expansion/americano.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 19,
            "name": "Кофе капучино",
            "category": "drinks",
            "description": "Кофе капучино в формате 0,25 л — вариант для перерыва за кофе. Закажите отдельно или вместе с шаурмой и закусками.",
            "nutrition": "Формат: 0,25 л.",
            "price": 139,
            "image": "img/menu-expansion/cappuccino.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 22,
            "name": "Тыквенный кофе",
            "category": "seasonal",
            "description": "Тыквенный кофе — осенний напиток сезонного меню. Добавьте к заказу, когда хочется попробовать сезонное предложение вместо обычного кофе.",
            "nutrition": "",
            "price": 109,
            "image": "img/menu-expansion/pumpkin-coffee.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        },
        {
            "id": 23,
            "name": "Мохито",
            "category": "seasonal",
            "description": "Мохито — прохладный напиток летнего меню. Сезонная альтернатива привычным напиткам к шаурме или закускам.",
            "nutrition": "",
            "price": 109,
            "image": "img/menu-expansion/mojito-v2.webp",
            "imageWidth": 768,
            "imageHeight": 768,
            "sourceRef": "Итоговый бизнес-проект, 4.3"
        }
    ];

    const offers = {
        standardId: 1,
        waterId: 15,
        combo: { name: "Стандартная шаурма + вода", price: 249 },
        duo: { name: "Вдвоём", price: 399 },
        student: { name: "Студенческая скидка", discount: 10, startHour: 15, endHour: 17 },
        timeZone: "Europe/Moscow"
    };

    products.forEach(function (product) {
        product.image = new URL(product.image, catalogURL).href;
        product.canOrder = Number.isFinite(product.price) && product.price > 0;
        product.priceLabel = product.canOrder ? `${product.price} ₽` : "Временно недоступно";
    });

    window.menuCatalog = { categories: categories, products: products, offers: offers };
}());
