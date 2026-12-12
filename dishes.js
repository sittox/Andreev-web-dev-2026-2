const dishes = [
    {
        keyword:'gaspacho',
        name: 'Гаспачо',
        price: 195,
        category: 'soup',
        count: '350 г',
        kind: 'veg',
        image: 'gazpacho_soup'
    },
    {
        keyword:'mushroom_soup',
        name: 'Грибной суп',
        price: 185,
        category: 'soup',
        count: '330 г',
        kind: 'veg',
        image: 'mushroom_soup'
    },
    {
        keyword:'norwegian_soup',
        name: 'Норвежский суп',
        price: 270,
        category: 'soup',
        count: '340 г',
        kind: 'fish',
        image: 'norwegian_soup'
    },

    
    {
        keyword:'fried_potatoes',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main',
        count: '250 г',
        kind: 'veg',
        image: 'friedpotatoes'
    },
    {
        keyword:'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main',
        count: '310 г',
        kind: 'meat',
        image: 'lasagna'
    },
    {
        keyword:'chiken_cutlets',
        name: 'Куриные котлеты с картофельным пюре',
        price: 225,
        category: 'main',
        count: '280 г',
        kind: 'meat',
        image: 'chickencutlets'
    },


    {
        keyword: 'orange_juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'drink',
        count: '300 мл',
        kind: 'cold',
        image: 'orangejuice'
    },
    {
        keyword: 'apple_juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'drink',
        count: '300 мл',
        kind: 'cold',
        image: 'applejuice'
    },
    {
        keyword: 'carrot_juice',
        name: 'Морковный сок',
        price: 110,
        category: 'drink',
        count: '300 мл',
        kind: 'cold',
        image: 'carrotjuice'
    },
    {
        keyword: 'fish_soup',
        name: 'Уха с лососем',
        price: 285,
        category: 'soup',
        kind: 'fish',
        count: '350 г',
        image: 'fish_soup'
    },
    {
        keyword: 'borsch',
        name: 'Борщ с говядиной',
        price: 240,
        category: 'soup',
        kind: 'meat',
        count: '350 г',
        image: 'borsch'
    },
    {
        keyword: 'noodles',
        name: 'Куриный суп с лапшой',
        price: 210,
        category: 'soup',
        kind: 'meat',
        count: '330 г',
        image: 'noodles'
    },
    {
        keyword: 'salmon',
        name: 'Стейк из лосося',
        price: 490,
        category: 'main',
        kind: 'fish',
        count: '220 г',
        image: 'salmon'
    },
    {
        keyword: 'cod',
        name: 'Треска в панировке',
        price: 320,
        category: 'main',
        kind: 'fish',
        count: '240 г',
        image: 'cod'
    },
    {
        keyword: 'pasta',
        name: 'Спагетти с томатами',
        price: 245,
        category: 'main',
        kind: 'veg',
        count: '280 г',
        image: 'pasta'
    },
    {
        keyword: 'tuna',
        name: 'Салат с тунцом',
        price: 280,
        category: 'salad',
        kind: 'fish',
        count: '180 г',
        image: 'tuna'
    },
    {
        keyword: 'caesar',
        name: 'Цезарь с курицей',
        price: 260,
        category: 'salad',
        kind: 'meat',
        count: '200 г',
        image: 'caesar'
    },
    {
        keyword: 'greek',
        name: 'Греческий салат',
        price: 210,
        category: 'salad',
        kind: 'veg',
        count: '180 г',
        image: 'greek'
    },
    {
        keyword: 'beet',
        name: 'Свёкла с орехами',
        price: 150,
        category: 'salad',
        kind: 'veg',
        count: '160 г',
        image: 'beet'
    },
    {
        keyword: 'vegetables',
        name: 'Овощной салат',
        price: 160,
        category: 'salad',
        kind: 'veg',
        count: '180 г',
        image: 'vegetables'
    },
    {
        keyword: 'hummus',
        name: 'Хумус с питой',
        price: 190,
        category: 'salad',
        kind: 'veg',
        count: '170 г',
        image: 'hummus'
    },
    {
        keyword: 'tea',
        name: 'Чёрный чай',
        price: 85,
        category: 'drink',
        kind: 'hot',
        count: '250 мл',
        image: 'tea'
    },
    {
        keyword: 'coffee',
        name: 'Капучино',
        price: 150,
        category: 'drink',
        kind: 'hot',
        count: '250 мл',
        image: 'coffee'
    },
    {
        keyword: 'chocolate',
        name: 'Горячий шоколад',
        price: 165,
        category: 'drink',
        kind: 'hot',
        count: '200 мл',
        image: 'chocolate'
    },
    {
        keyword: 'brownie',
        name: 'Брауни',
        price: 120,
        category: 'dessert',
        kind: 'small',
        count: '80 г',
        image: 'brownie'
    },
    {
        keyword: 'macarons',
        name: 'Макароны с малиной',
        price: 140,
        category: 'dessert',
        kind: 'small',
        count: '75 г',
        image: 'macarons'
    },
    {
        keyword: 'icecream',
        name: 'Ванильное мороженое',
        price: 100,
        category: 'dessert',
        kind: 'small',
        count: '90 г',
        image: 'icecream'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 210,
        category: 'dessert',
        kind: 'medium',
        count: '150 г',
        image: 'cheesecake'
    },
    {
        keyword: 'tiramisu',
        name: 'Тирамису',
        price: 230,
        category: 'dessert',
        kind: 'medium',
        count: '160 г',
        image: 'tiramisu'
    },
    {
        keyword: 'cake',
        name: 'Клубничный торт',
        price: 690,
        category: 'dessert',
        kind: 'large',
        count: '600 г',
        image: 'cake'
    }
];
