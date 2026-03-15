export const RESTAURANTS = [
  { id:'r1',  name:'Классик Бургер',  cat:'burger',  img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&h=200&fit=crop', rating:4.8, time:'20–30', badge:'−30%', badgeColor:'#ef4444', tags:['Бургер','Фастфуд'] },
  { id:'r2',  name:'Pizza Roma',       cat:'pizza',   img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=200&fit=crop', rating:4.7, time:'25–35', badge:'Жаңы ✨',badgeColor:'#16a34a', tags:['Пицца','Италия'] },
  { id:'r3',  name:'Суши Бишкек',      cat:'sushi',   img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&h=200&fit=crop', rating:4.9, time:'30–45', badge:'ТОП',   badgeColor:'#8b5cf6', tags:['Суши','Япон'] },
  { id:'r4',  name:'Лагман Хаус',      cat:'kyrgyz',  img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=200&fit=crop', rating:4.9, time:'15–25', badge:'🔥 Хит',badgeColor:'#f59e0b', tags:['Лагман','Манты'] },
  { id:'r5',  name:'KFC Бишкек',       cat:'chicken', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=200&fit=crop', rating:4.5, time:'25–35', badge:'−30%', badgeColor:'#ef4444', tags:['Курица','Фастфуд'] },
  { id:'r6',  name:'Pasta & More',     cat:'pasta',   img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=200&fit=crop', rating:4.6, time:'20–30', badge:'NEW',   badgeColor:'#16a34a', tags:['Паста','Италия'] },
  { id:'r7',  name:'Sweet Moment',     cat:'dessert', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=200&fit=crop', rating:4.8, time:'10–20', badge:'🎂',    badgeColor:'#8b5cf6', tags:['Десерт','Торт'] },
  { id:'r8',  name:'Aroma Coffee',     cat:'drinks',  img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&h=200&fit=crop', rating:4.7, time:'10–15', badge:'−50%', badgeColor:'#8b5cf6', tags:['Кофе'] },
  { id:'r9',  name:'Ошпаз Дастархан', cat:'kyrgyz',  img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=200&fit=crop', rating:4.9, time:'20–30', badge:'ТОП',   badgeColor:'#f59e0b', tags:['Манты','Самса'] },
  { id:'r10', name:'Grill House',      cat:'chicken', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=600&h=200&fit=crop', rating:4.6, time:'25–35', badge:'',     badgeColor:'',        tags:['Гриль','Шашлык'] },
  { id:'r11', name:'Salad Bar',        cat:'salad',   img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=200&fit=crop', rating:4.7, time:'10–15', badge:'ПП',   badgeColor:'#16a34a', tags:['Салат','ПП'] },
  { id:'r12', name:'Soup Kitchen',     cat:'soup',    img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=200&fit=crop', rating:4.6, time:'15–25', badge:'',     badgeColor:'',        tags:['Суп'] },
]

export const FOODS = [
  // BURGER (8)
  { id:1,  name:'Классик Чизбургер',   cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', p:280, w:.4, r:4.9, t:18, rest:'Классик Бургер', desc:'Говяжья котлета 200г, чеддер, фирменный соус' },
  { id:2,  name:'Двойной Смэш',        cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', p:420, w:.6, r:4.8, t:22, rest:'Классик Бургер', desc:'Две котлеты 150г, двойной сыр' },
  { id:3,  name:'BBQ Bacon',           cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop', p:360, w:.5, r:4.7, t:20, rest:'Классик Бургер', desc:'Говядина, хрустящий бекон, BBQ соус' },
  { id:4,  name:'Куриный Crispy',      cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop', p:290, w:.4, r:4.6, t:18, rest:'KFC Бишкек',    desc:'Хрустящая курица, сливочный соус' },
  { id:5,  name:'Веган Бургер',        cat:'burger',  e:'🌱', img:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop', p:320, w:.4, r:4.5, t:18, rest:'Классик Бургер', desc:'Растительная котлета, авокадо' },
  { id:6,  name:'Мини Сет 3шт',        cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', p:380, w:.5, r:4.7, t:20, rest:'Классик Бургер', desc:'3 мини-бургера с разными соусами' },
  { id:7,  name:'Рыбный Бургер',       cat:'burger',  e:'🐟', img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop', p:310, w:.4, r:4.4, t:20, rest:'KFC Бишкек',    desc:'Хрустящая рыба, тартар соус' },
  { id:8,  name:'Острый Бургер',       cat:'burger',  e:'🌶', img:'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop', p:330, w:.5, r:4.6, t:19, rest:'Классик Бургер', desc:'Халапеньо, острый соус' },
  // PIZZA (8)
  { id:9,  name:'Маргарита',           cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop', p:350, w:.8, r:4.9, t:25, rest:'Pizza Roma',    desc:'Томатный соус, моцарелла, базилик' },
  { id:10, name:'Пепперони Хот',       cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', p:420, w:.9, r:4.8, t:28, rest:'Pizza Roma',    desc:'Острая пепперони, двойная моцарелла' },
  { id:11, name:'Четыре Сыра',         cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', p:480, w:.9, r:4.7, t:30, rest:'Pizza Roma',    desc:'Моцарелла, дор-блю, пармезан, рикотта' },
  { id:12, name:'Барбекю Чикен',       cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', p:440, w:.9, r:4.6, t:28, rest:'Pizza Roma',    desc:'Курица гриль, BBQ соус' },
  { id:13, name:'Гавайская',           cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop', p:400, w:.8, r:4.5, t:27, rest:'Pizza Roma',    desc:'Ветчина, ананас, моцарелла' },
  { id:14, name:'Грибная',             cat:'pizza',   e:'🍄', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', p:390, w:.8, r:4.6, t:26, rest:'Pizza Roma',    desc:'Белые грибы, трюфельное масло' },
  { id:15, name:'Мясная Макс',         cat:'pizza',   e:'🥩', img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop', p:520, w:1.0, r:4.8, t:32, rest:'Pizza Roma',   desc:'Пепперони, бекон, ветчина, курица' },
  { id:16, name:'Детская Пицца',       cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop', p:280, w:.6, r:4.7, t:22, rest:'Pizza Roma',    desc:'Маленькая пицца с томатом и сыром' },
  // SUSHI (8)
  { id:17, name:'Калифорния',          cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1617196034538-9e4a7c2e0d39?w=400&h=300&fit=crop', p:520, w:.5, r:4.9, t:35, rest:'Суши Бишкек',  desc:'Краб, авокадо, огурец, тобико' },
  { id:18, name:'Филадельфия',         cat:'sushi',   e:'🍱', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop', p:580, w:.6, r:4.8, t:35, rest:'Суши Бишкек',  desc:'Норвежский лосось, крим-чиз' },
  { id:19, name:'Дракон Ролл',         cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop', p:620, w:.6, r:4.7, t:40, rest:'Суши Бишкек',  desc:'Угорь, авокадо, острый соус' },
  { id:20, name:'Тунец Сашими',        cat:'sushi',   e:'🐟', img:'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&h=300&fit=crop', p:680, w:.4, r:4.9, t:30, rest:'Суши Бишкек',  desc:'Свежий тунец 8 кусочков' },
  { id:21, name:'Лосось Нигири',       cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1617196034082-a4082a4df71e?w=400&h=300&fit=crop', p:450, w:.3, r:4.8, t:30, rest:'Суши Бишкек',  desc:'Нигири с лососем 6 штук' },
  { id:22, name:'Спайси Ролл',         cat:'sushi',   e:'🌶', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop', p:540, w:.5, r:4.6, t:35, rest:'Суши Бишкек',  desc:'Острый соус, тунец, авокадо' },
  { id:23, name:'Радуга Ролл',         cat:'sushi',   e:'🌈', img:'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&h=300&fit=crop', p:660, w:.6, r:4.8, t:38, rest:'Суши Бишкек',  desc:'8 видов рыбы' },
  { id:24, name:'Эби Темпура',         cat:'sushi',   e:'🦐', img:'https://images.unsplash.com/photo-1617196034539-5cdbe03bed5c?w=400&h=300&fit=crop', p:490, w:.4, r:4.7, t:35, rest:'Суши Бишкек',  desc:'Хрустящая темпура, терияки' },
  // KYRGYZ (8)
  { id:25, name:'Лагман Уйгурский',    cat:'kyrgyz',  e:'🍜', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop', p:280, w:.7, r:4.9, t:20, rest:'Лагман Хаус',   desc:'Говядина, домашняя лапша, специи' },
  { id:26, name:'Манты Классик',       cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:240, w:.6, r:4.9, t:25, rest:'Ошпаз Дастархан',desc:'10 штук, говядина-лук, катык' },
  { id:27, name:'Самса Говядина',      cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1624374053855-39a5a1a41402?w=400&h=300&fit=crop', p:90,  w:.2, r:4.8, t:15, rest:'Ошпаз Дастархан',desc:'Слоёное тесто, говядина 3 шт' },
  { id:28, name:'Боорсок с мёдом',     cat:'kyrgyz',  e:'🍩', img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop', p:150, w:.3, r:4.7, t:10, rest:'Ошпаз Дастархан',desc:'Традиционная кыргызская выпечка' },
  { id:29, name:'Шурпа Кыргызская',    cat:'kyrgyz',  e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:260, w:.8, r:4.8, t:20, rest:'Лагман Хаус',   desc:'Наваристый суп с бараниной' },
  { id:30, name:'Плов Узбекский',      cat:'kyrgyz',  e:'🍚', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop', p:220, w:.6, r:4.8, t:20, rest:'Ошпаз Дастархан',desc:'Баранина, морковь, рис' },
  { id:31, name:'Оромо',               cat:'kyrgyz',  e:'🫔', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:200, w:.5, r:4.7, t:22, rest:'Ошпаз Дастархан',desc:'Рулет из теста с мясом и тыквой' },
  { id:32, name:'Бешбармак',           cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop', p:350, w:.9, r:4.9, t:30, rest:'Ошпаз Дастархан',desc:'Национальное блюдо: мясо, лапша' },
  // CHICKEN (6)
  { id:33, name:'Крылышки BBQ',        cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop', p:320, w:.6, r:4.9, t:25, rest:'KFC Бишкек',    desc:'10 крылышек + BBQ соус' },
  { id:34, name:'Куриные Наггетсы',    cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop', p:200, w:.4, r:4.6, t:15, rest:'KFC Бишкек',    desc:'12 хрустящих наггетсов' },
  { id:35, name:'Цыплёнок Табака',     cat:'chicken', e:'🐓', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop', p:480, w:.8, r:4.8, t:35, rest:'Grill House',   desc:'Целый цыплёнок, чеснок, аджика' },
  { id:36, name:'Шаурма Куриная',      cat:'chicken', e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop', p:180, w:.4, r:4.7, t:12, rest:'Grill House',   desc:'Курица, овощи, сырный соус' },
  { id:37, name:'Гриль Сет',           cat:'chicken', e:'🔥', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop', p:560, w:1.0, r:4.8, t:30, rest:'Grill House',  desc:'Курица гриль + овощи + картофель' },
  { id:38, name:'Куриный Стейк',       cat:'chicken', e:'🥩', img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', p:380, w:.5, r:4.7, t:25, rest:'Grill House',   desc:'Филе курицы на гриле' },
  // PASTA (5)
  { id:39, name:'Карбонара',           cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', p:320, w:.5, r:4.9, t:22, rest:'Pasta & More',  desc:'Спагетти, бекон, яйцо, пармезан' },
  { id:40, name:'Болоньезе',           cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', p:300, w:.5, r:4.7, t:20, rest:'Pasta & More',  desc:'Говяжий рагу, свежая паста' },
  { id:41, name:'Феттучини Грибы',     cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop', p:340, w:.5, r:4.6, t:25, rest:'Pasta & More',  desc:'Белые грибы, сливки, пармезан' },
  { id:42, name:'Пенне Арабьята',      cat:'pasta',   e:'🌶', img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', p:290, w:.5, r:4.5, t:20, rest:'Pasta & More',  desc:'Острый томатный соус, базилик' },
  { id:43, name:'Лазанья',             cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', p:380, w:.6, r:4.7, t:28, rest:'Pasta & More',  desc:'Слоёная лазанья с говяжьим рагу' },
  // SALAD (6)
  { id:44, name:'Цезарь с Курицей',    cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', p:250, w:.4, r:4.8, t:10, rest:'Salad Bar',     desc:'Ромэн, курица гриль, пармезан' },
  { id:45, name:'Греческий Салат',     cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop', p:220, w:.4, r:4.6, t:10, rest:'Salad Bar',     desc:'Огурец, томат, оливки, фета' },
  { id:46, name:'Оливье Премиум',      cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&h=300&fit=crop', p:200, w:.4, r:4.7, t:8,  rest:'Salad Bar',     desc:'Телятина, домашний майонез' },
  { id:47, name:'Нисуаз',              cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', p:280, w:.4, r:4.6, t:10, rest:'Salad Bar',     desc:'Тунец, яйцо, оливки' },
  { id:48, name:'Тайский Салат',       cat:'salad',   e:'🦐', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop', p:320, w:.4, r:4.7, t:12, rest:'Salad Bar',     desc:'Рисовая лапша, арахис, кинза' },
  { id:49, name:'ПП Боул',             cat:'salad',   e:'🥙', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', p:300, w:.5, r:4.8, t:10, rest:'Salad Bar',     desc:'Киноа, авокадо, яйцо пашот' },
  // SOUP (4)
  { id:50, name:'Борщ Украинский',     cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:220, w:.7, r:4.7, t:18, rest:'Soup Kitchen',  desc:'Наваристый борщ со сметаной' },
  { id:51, name:'Том Ям',              cat:'soup',    e:'🌶', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop', p:300, w:.6, r:4.8, t:20, rest:'Soup Kitchen',  desc:'Острый тайский суп с креветками' },
  { id:52, name:'Крем-Суп Грибной',   cat:'soup',    e:'🍄', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:240, w:.5, r:4.6, t:15, rest:'Soup Kitchen',  desc:'Белые грибы, сливки' },
  { id:53, name:'Харчо',               cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:260, w:.7, r:4.7, t:18, rest:'Soup Kitchen',  desc:'Острый грузинский суп' },
  // DESSERT (7)
  { id:54, name:'Тирамису',            cat:'dessert', e:'🍰', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', p:180, w:.2, r:4.9, t:5,  rest:'Sweet Moment',  desc:'Маскарпоне, савоярди, эспрессо' },
  { id:55, name:'Чизкейк Нью-Йорк',   cat:'dessert', e:'🎂', img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop', p:160, w:.2, r:4.8, t:5,  rest:'Sweet Moment',  desc:'Крем-чиз, ванильный бисквит' },
  { id:56, name:'Шоколадный Фондан',   cat:'dessert', e:'🍫', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop', p:200, w:.2, r:4.9, t:12, rest:'Sweet Moment',  desc:'Тёплый бисквит, жидкая серединка' },
  { id:57, name:'Мороженое 3 шарика',  cat:'dessert', e:'🍨', img:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop', p:120, w:.2, r:4.7, t:3,  rest:'Sweet Moment',  desc:'Ваниль, шоколад, клубника' },
  { id:58, name:'Панна Котта',         cat:'dessert', e:'🍮', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', p:150, w:.2, r:4.7, t:5,  rest:'Sweet Moment',  desc:'Сливочный десерт с ягодами' },
  { id:59, name:'Наполеон',            cat:'dessert', e:'🎂', img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop', p:140, w:.2, r:4.8, t:5,  rest:'Sweet Moment',  desc:'Слоёный торт с заварным кремом' },
  { id:60, name:'Вафельный Рожок',     cat:'dessert', e:'🍦', img:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop', p:80,  w:.1, r:4.6, t:2,  rest:'Sweet Moment',  desc:'Мороженое в вафельном рожке' },
  // DRINKS (7)
  { id:61, name:'Кофе Капучино',       cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop', p:130, w:.3, r:4.7, t:5,  rest:'Aroma Coffee',  desc:'Двойной эспрессо + молоко' },
  { id:62, name:'Свежевыжатый Сок',    cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&h=300&fit=crop', p:120, w:.4, r:4.8, t:5,  rest:'Aroma Coffee',  desc:'Апельсин / яблоко / морковь' },
  { id:63, name:'Айран Үй',            cat:'drinks',  e:'🥛', img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop', p:60,  w:.4, r:4.9, t:0,  rest:'Лагман Хаус',   desc:'Свежий домашний айран 300мл' },
  { id:64, name:'Смузи Тропик',        cat:'drinks',  e:'🍹', img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop', p:150, w:.4, r:4.8, t:5,  rest:'Aroma Coffee',  desc:'Манго, ананас, банан, кокос' },
  { id:65, name:'Латте Карамель',      cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=400&h=300&fit=crop', p:150, w:.3, r:4.7, t:5,  rest:'Aroma Coffee',  desc:'Эспрессо, молоко, карамельный сироп' },
  { id:66, name:'Кола / Фанта',        cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop', p:80,  w:.5, r:4.5, t:0,  rest:'KFC Бишкек',    desc:'Холодная банка 0.5л' },
  { id:67, name:'Матча Латте',         cat:'drinks',  e:'🍵', img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop', p:160, w:.3, r:4.7, t:5,  rest:'Aroma Coffee',  desc:'Японский зелёный чай + молоко' },
]

export const ZONES = {
  center: { ky:'Борбор 🏙', ru:'Центр 🏙',   price:100 },
  south:  { ky:'Түштүк 🌅', ru:'Юг 🌅',      price:120 },
  east:   { ky:'Чыгыш 🌄',  ru:'Восток 🌄',  price:150 },
  west:   { ky:'Батыш 🌇',  ru:'Запад 🌇',   price:130 },
}

export const PROMOS = {
  БЫСТРО10:  { discount:0.10, label:'−10%',           freeShip:false },
  ЖАНЫ20:    { discount:0.20, label:'−20%',           freeShip:false },
  БЕКЕР:     { discount:0,    label:'Бекер жеткирүү', freeShip:true  },
  FOODASH20: { discount:0.20, label:'−20%',           freeShip:false },
}

export const CATEGORIES = [
  { id:'all',     ky:'Баары',     ru:'Все',       e:'🍽' },
  { id:'burger',  ky:'Бургер',    ru:'Бургер',    e:'🍔' },
  { id:'pizza',   ky:'Пицца',     ru:'Пицца',     e:'🍕' },
  { id:'sushi',   ky:'Суши',      ru:'Суши',      e:'🍣' },
  { id:'kyrgyz',  ky:'Манты',     ru:'Манты',     e:'🥟' },
  { id:'chicken', ky:'Курица',    ru:'Курица',    e:'🍗' },
  { id:'pasta',   ky:'Паста',     ru:'Паста',     e:'🍝' },
  { id:'salad',   ky:'Салат',     ru:'Салат',     e:'🥗' },
  { id:'soup',    ky:'Суп',       ru:'Суп',       e:'🍲' },
  { id:'dessert', ky:'Десерт',    ru:'Десерт',    e:'🍰' },
  { id:'drinks',  ky:'Суусундук', ru:'Напиток',   e:'🥤' },
]
