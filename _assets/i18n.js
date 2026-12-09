/* Переключатель языка: русский + узбекский (uz-*) или кыргызский (kg-*). Отзывы не переводим (дословно). */
(function(){
var me=document.currentScript,L2=(me&&me.getAttribute('data-l2'))||'uz',C=L2==='ky'?1:0;
var T={
'Контакты':['Kontaktlar','Байланыш'],'Когда вы работаете?':['Qachon ishlaysiz?','Качан иштейсиздер?'],'Сколько стоит':['Narxi qancha','Канча турат'],
'Цены':['Narxlar','Баалар'],'Например, Toyota Camry 70':['Masalan, Toyota Camry 70','Мисалы, Toyota Camry 70'],'Где вы находитесь?':['Qayerdasiz?','Кайда жайгашкансыздар?'],
'Марка и модель':['Marka va model','Марка жана модель'],'Как доехать':['Qanday borish mumkin','Кантип барса болот'],'Узнать цену':['Narxni bilish','Бааны билүү'],
'Кроссовер':['Krossover','Кроссовер'],'Выберите услуги':['Xizmatlarni tanlang','Кызматтарды тандаңыз'],'Как узнать точную цену?':['Aniq narxni qanday bilsa boʻladi?','Так бааны кантип билсе болот?'],
'Рассчитать стоимость':['Narxni hisoblash','Бааны эсептөө'],'Наши работы':['Bizning ishlarimiz','Биздин иштер'],'довольных клиентов':['mamnun mijozlar','ыраазы кардарлар'],
'оценок клиентов':['mijozlar bahosi','кардарлардын баасы'],'Позвонить':['Qoʻngʻiroq qilish','Чалуу'],'Тип автомобиля':['Avtomobil turi','Унаанын түрү'],'Седан':['Sedan','Седан'],
'Частые вопросы':['Koʻp beriladigan savollar','Көп берилүүчү суроолор'],'Закрыть':['Yopish','Жабуу'],'Внедорожник':['Yoʻltanlamas','Жол тандабас'],'Минивэн':['Miniven','Минивэн'],
'Готово':['Tayyor','Даяр'],'Листайте вправо →':['Oʻngga suring →','Оңго сүрүңүз →'],'Работы':['Ishlar','Иштер'],'Отзывы':['Sharhlar','Пикирлер'],
'Что говорят клиенты':['Mijozlar nima deydi','Кардарлар эмне дейт'],'Как можно оплатить?':['Qanday toʻlash mumkin?','Кантип төлөсө болот?'],
'Плёнка':['Plyonka','Плёнка'],'Кожа':['Teri','Тери'],'Реставрация кожи':['Terini tiklash','Терини калыбына келтирүү'],
'Нажмите на поле сообщения и выберите «Вставить»':['Xabar maydonini bosing va «Qoʻyish»ni tanlang','Билдирүү талаасын басып, «Кыстаруу» дегенди тандаңыз'],
'Открыть чат в Telegram':['Telegramʼda chatni ochish','Telegramʼда чатты ачуу'],'Открыть чат в WhatsApp':['WhatsAppʼda chatni ochish','WhatsAppʼта чатты ачуу'],
'Осталось вставить его в чат и отправить.':['Endi uni chatga qoʻyib, yuboring.','Эми аны чатка кыстарып, жөнөтүңүз.'],
'Отправьте, мастер ответит с точной ценой':['Yuboring, usta aniq narx bilan javob beradi','Жөнөтүңүз, уста так баасы менен жооп берет'],
'Отправить расчёт в Telegram':['Hisobni Telegramʼga yuborish','Эсепти Telegramʼга жөнөтүү'],'Выберите услуги в калькуляторе, укажите марку и модель и нажмите «Отправить расчёт в Telegram». Расчёт скопируется, останется вставить его в чат и отправить.':['Kalkulyatorda xizmatlarni tanlang, marka va modelni kiriting va «Hisobni Telegramʼga yuborish»ni bosing. Hisob nusxalanadi, uni chatga qoʻyib yuborish qoladi.','Калькулятордон кызматтарды тандап, марка менен моделди жазып, «Эсепти Telegramʼга жөнөтүү» баскычын басыңыз. Эсеп көчүрүлөт, аны чатка коюп жөнөтүү гана калат.'],'Отправить расчёт в WhatsApp':['Hisobni WhatsAppʼga yuborish','Эсепти WhatsAppʼка жөнөтүү'],
'Расчёт скопирован':['Hisob nusxalandi','Эсеп көчүрүлдү'],'Скопировать ещё раз':['Yana nusxalash','Дагы бир жолу көчүрүү'],'Откройте чат кнопкой ниже':['Quyidagi tugma orqali chatni oching','Төмөнкү баскыч менен чатты ачыңыз'],
'Скопировано':['Nusxalandi','Көчүрүлдү'],'Не удалось скопировать':['Nusxalab boʻlmadi','Көчүрүү мүмкүн болбоду'],'Скопируйте расчёт':['Hisobni nusxalang','Эсепти көчүрүңүз'],
'Выделите текст ниже и скопируйте, затем вставьте в чат.':['Quyidagi matnni belgilab nusxalang, soʻng chatga qoʻying.','Төмөнкү текстти белгилеп көчүрүңүз, анан чатка кыстарыңыз.'],
'Написать в WhatsApp':['WhatsAppʼga yozish','WhatsAppʼка жазуу'],'Написать в Telegram':['Telegramʼga yozish','Telegramʼга жазуу'],
'Отправить заявку':['Ariza yuborish','Арыз жөнөтүү'],'по запросу':['soʻrov boʻyicha','суроо боюнча'],'цены по запросу':['narxlar soʻrov boʻyicha','баалар суроо боюнча'],
'Все фото в 2ГИС':['Barcha suratlar 2GISʼda','Бардык сүрөттөр 2ГИСте'],'Все фото в Яндекс Картах':['Barcha suratlar Yandex Xaritalarda','Бардык сүрөттөр Яндекс Карталарда'],
'в 2ГИС':['2GISʼda','2ГИСте'],'в Яндекс Картах':['Yandex Xaritalarda','Яндекс Карталарда'],
'Читать в 2ГИС →':['2GISʼda oʻqish →','2ГИСте окуу →'],'Читать в Яндекс Картах →':['Yandex Xaritalarda oʻqish →','Яндекс Карталарда окуу →'],
'Детейлинг-центр':['Deteyling markazi','Детейлинг борбору'],'Студия тонирования':['Tonirovka studiyasi','Тонировка студиясы'],'Автосервис':['Avtoservis','Автосервис'],
'Центр тонирования и оклейки авто':['Tonirovka va avto qoplash markazi','Тонировка жана унааны каптоо борбору'],'Тюнинг-центр':['Tyuning markazi','Тюнинг борбору'],
'Студия тонирования и тюнинга авто':['Tonirovka va tyuning studiyasi','Тонировка жана тюнинг студиясы'],'Мирабадский район':['Mirobod tumani','Мирабад району'],
/* услуги */
'Защитные плёнки':['Himoya plyonkalari','Коргоочу плёнкалар'],'Полировка и керамика':['Polirovka va keramika','Жылмалоо жана керамика'],'Полировка':['Polirovka','Жылмалоо'],
'Салон и химчистка':['Salon va kimyoviy tozalash','Салон жана химиялык тазалоо'],'Салон':['Salon','Салон'],'Тонировка':['Tonirovka','Тонировка'],'Шумоизоляция':['Shovqin izolyatsiyasi','Ызы-чуу изоляциясы'],
'Мойка':['Yuvish','Жуу'],'Стёкла':['Oynalar','Айнектер'],'Кузовной ремонт':['Kuzov taʼmiri','Кузовду оңдоо'],'Другие услуги':['Boshqa xizmatlar','Башка кызматтар'],'Керамика':['Keramika','Керамика'],
'Химчистка салона':['Salonni kimyoviy tozalash','Салонду химиялык тазалоо'],'Химчистка':['Kimyoviy tozalash','Химиялык тазалоо'],'Химчистка салона автомобиля':['Avtomobil salonini kimyoviy tozalash','Унаанын салонун химиялык тазалоо'],
'Полировка фар':['Faralarni polirovka qilish','Фараларды жылмалоо'],'Полировка и чистка фар':['Faralarni polirovka va tozalash','Фараларды жылмалоо жана тазалоо'],
'Тонировка задней полусферы':['Orqa oynalarni tonirovka qilish','Арткы айнектерди тонировкалоо'],'Задняя полусфера':['Orqa oynalar','Арткы айнектер'],'Тонировка заднего салона':['Orqa salon tonirovkasi','Арткы салонду тонировкалоо'],
'Тонировка передних стёкол':['Old oynalarni tonirovka qilish','Алдыңкы айнектерди тонировкалоо'],'Тонировка передних стекол':['Old oynalarni tonirovka qilish','Алдыңкы айнектерди тонировкалоо'],
'Тонировка стекол':['Oynalarni tonirovka qilish','Айнектерди тонировкалоо'],'Тонировка любой сложности':['Har qanday murakkablikdagi tonirovka','Ар кандай татаалдыктагы тонировка'],
'Полировка кузова':['Kuzovni polirovka qilish','Кузовду жылмалоо'],'Полировка автомобиля':['Avtomobilni polirovka qilish','Унааны жылмалоо'],'Полировка авто':['Avtomobilni polirovka qilish','Унааны жылмалоо'],
'Восстановительная полировка кузова':['Kuzovni tiklovchi polirovka','Кузовду калыбына келтирүүчү жылмалоо'],'Стандартная полировка кузова':['Kuzovni standart polirovka qilish','Кузовду стандарттуу жылмалоо'],
'Полировка кузова и комплексная керамическая защита':['Kuzov polirovkasi va kompleks keramik himoya','Кузовду жылмалоо жана комплекстүү керамикалык коргоо'],
'Полировка и нанесение керамики на кузов':['Polirovka va kuzovga keramika qoplash','Жылмалоо жана кузовго керамика каптоо'],'Полировка кузова с керамикой':['Keramika bilan kuzov polirovkasi','Керамика менен кузовду жылмалоо'],
'Профессиональная полировка кузова автомобиля':['Avtomobil kuzovini professional polirovka qilish','Унаанын кузовун кесипкөй жылмалоо'],'Восстановительная, профессиональная полировка ЛКП':['Boʻyoq qoplamasini tiklovchi professional polirovka','Боёкту калыбына келтирүүчү кесипкөй жылмалоо'],
'3-х этапная полировка':['3 bosqichli polirovka','3 этаптуу жылмалоо'],'Полировка в 3 этапа':['3 bosqichli polirovka','3 этаптуу жылмалоо'],'Легкая полировка в 1 этап':['1 bosqichli yengil polirovka','1 этаптуу жеңил жылмалоо'],
'Нанесение керамики':['Keramika qoplash','Керамика каптоо'],'Керамическое покрытие':['Keramik qoplama','Керамикалык каптоо'],'Нанесение керамичечких составов на ЛКП':['Boʻyoq qoplamasiga keramika qoplash','Боёкко керамика каптоо'],
'Оклейка кузова плёнкой':['Kuzovni plyonka bilan qoplash','Кузовду плёнка менен каптоо'],'Бронь капота':['Kapotni himoya plyonkasi bilan qoplash','Капотту коргоочу плёнка менен каптоо'],
'Бронь зон риска':['Xavfli zonalarni himoyalash','Тобокелдик зоналарын коргоо'],'Оклейка зоны риска':['Xavfli zonalarni qoplash','Тобокелдик зоналарын каптоо'],'Зона риска 1':['Xavfli zona 1','Тобокелдик зонасы 1'],
'Зона риска 2':['Xavfli zona 2','Тобокелдик зонасы 2'],'Зона риска 3':['Xavfli zona 3','Тобокелдик зонасы 3'],'Полная оклейка':['Toʻliq qoplash','Толук каптоо'],'Частичная оклейка':['Qisman qoplash','Жарым-жартылай каптоо'],
'Оклейка кузова всеми видами плёнок':['Kuzovni barcha turdagi plyonkalar bilan qoplash','Кузовду бардык түрдөгү плёнкалар менен каптоо'],'Оклейка авто':['Avtomobilni qoplash','Унааны каптоо'],
'Оклейка авто в бронепленку и виниловую':['Avtomobilni himoya va vinil plyonka bilan qoplash','Унааны коргоочу жана винил плёнка менен каптоо'],'Оклейка в бронепленку в круг':['Toʻliq himoya plyonkasi bilan qoplash','Толугу менен коргоочу плёнка менен каптоо'],
'Профессиональная оклейка кузова в защитные и виниловые плёнки':['Kuzovni himoya va vinil plyonkalar bilan professional qoplash','Кузовду коргоочу жана винил плёнкалар менен кесипкөй каптоо'],
'Оклейка бронеплёнкой (полная)':['Himoya plyonkasi bilan qoplash (toʻliq)','Коргоочу плёнка менен каптоо (толук)'],'Оклейка бронеплёнкой (зона 1)':['Himoya plyonkasi bilan qoplash (1-zona)','Коргоочу плёнка менен каптоо (1-зона)'],
'Оклейка бронеплёнкой (зона 2)':['Himoya plyonkasi bilan qoplash (2-zona)','Коргоочу плёнка менен каптоо (2-зона)'],'Защитная плёнка на кузов':['Kuzov uchun himoya plyonkasi','Кузовго коргоочу плёнка'],
'Защитная плёнка на зоны риска':['Xavfli zonalar uchun himoya plyonkasi','Тобокелдик зоналарына коргоочу плёнка'],'Защита лобового стекла':['Old oynani himoyalash','Алдыңкы айнекти коргоо'],
'Оклейка лобового стекла':['Old oynani plyonka bilan qoplash','Алдыңкы айнекти плёнка менен каптоо'],'Вкруг кроме лобового':['Old oynadan tashqari hammasi','Алдыңкы айнектен башкасынын баары'],
'Торцы дверей и подружки':['Eshik chetlari va boʻsagʻalar','Эшиктин четтери жана босоголор'],'2 двери':['2 eshik','2 эшик'],
'Реставрация кожаного салона':['Teri salonni tiklash','Тери салонду калыбына келтирүү'],'Локальный ремонт кожи: потёртости, трещины':['Terini mahalliy taʼmirlash: ishqalanish, yoriqlar','Терини жергиликтүү оңдоо: сүрүлүүлөр, жаракалар'],
'Защитная пропитка кожи':['Teri uchun himoya shimdirmasi','Тери үчүн коргоочу сиңдирме'],'Детейлинг-химчистка салона':['Salonni deteyling-kimyoviy tozalash','Салонду детейлинг-химиялык тазалоо'],
'Детейлинг-химчистка':['Deteyling-kimyoviy tozalash','Детейлинг-химиялык тазалоо'],'Ген уборка (химчистка)':['Bosh tozalash (kimyoviy tozalash)','Жалпы тазалоо (химиялык тазалоо)'],
'Химчистка без разбора':['Qismlarga ajratmasdan kimyoviy tozalash','Ажыратпай химиялык тазалоо'],'Химчистка с разбором':['Qismlarga ajratib kimyoviy tozalash','Ажыратып химиялык тазалоо'],
'Химчистка салона (без разбора)':['Salonni kimyoviy tozalash (ajratmasdan)','Салонду химиялык тазалоо (ажыратпай)'],'Сухой туман- Озонация':['Quruq tuman va ozonlash','Кургак туман жана озондоо'],
'Детейлинг-мойка':['Deteyling yuvish','Детейлинг жуу'],'Детейлинг мойка':['Deteyling yuvish','Детейлинг жуу'],'Мойка подкапотного пространства':['Kapot ostini yuvish','Капоттун астын жуу'],
'Детейлинг-мойка кузова, салона, двигателя автомобиля':['Kuzov, salon va dvigatelni deteyling yuvish','Кузовду, салонду жана кыймылдаткычты детейлинг жуу'],
'Комплексная шумоизоляция':['Kompleks shovqin izolyatsiyasi','Комплекстүү ызы-чуу изоляциясы'],'Частичная шумоизоляция':['Qisman shovqin izolyatsiyasi','Жарым-жартылай ызы-чуу изоляциясы'],
'Шумоизоляция колесных арок':['Gʻildirak arkalari shovqin izolyatsiyasi','Дөңгөлөк аркаларынын ызы-чуу изоляциясы'],'Шумоизоляция кузова':['Kuzov shovqin izolyatsiyasi','Кузовдун ызы-чуу изоляциясы'],
'Шумоизоляция Стандарт':['Shovqin izolyatsiyasi Standart','Ызы-чуу изоляциясы Стандарт'],'Шумоизоляция Premium':['Shovqin izolyatsiyasi Premium','Ызы-чуу изоляциясы Premium'],
'Шумо вибро звуко изоляция салона автомобиля':['Avtomobil salonining shovqin va tebranish izolyatsiyasi','Унаанын салонунун ызы-чуу жана титирөө изоляциясы'],
'Демонтаж и чистка клея на стеклах':['Plyonkani olib tashlash va oynalardagi yelimni tozalash','Плёнканы алып, айнектердеги желимди тазалоо'],
'Покраска деталей':['Detallarni boʻyash','Тетиктерди боёо'],'Локальная покраска кузова':['Kuzovni mahalliy boʻyash','Кузовду жергиликтүү боёо'],'Покраска дисков':['Disklarni boʻyash','Дисктерди боёо'],
'Порошковая покраска дисков по заводским технологиям':['Disklarni zavod texnologiyasi boʻyicha kukunli boʻyash','Дисктерди заводдук технология боюнча порошок менен боёо'],
'Удаления вмятин без покраски':['Boʻyamasdan botiqlarni tekislash','Боёбой эле чуңкурларды түздөө'],'Рихтовка кузова':['Kuzovni tekislash','Кузовду түздөө'],
'Перетяжка 4 сидения':['4 oʻrindiqni qayta qoplash','4 отургучту кайра каптоо'],'Перетяжка тряпичного салона':['Mato salonni qayta qoplash','Кездеме салонду кайра каптоо'],
'Установка обвесов':['Tyuning qismlarini oʻrnatish','Тюнинг тетиктерин орнотуу'],'Фото на продажу':['Sotish uchun suratga olish','Сатуу үчүн сүрөткө тартуу'],
'Комплекс услуг (полировка, керамика, химчистка)':['Xizmatlar kompleksi (polirovka, keramika, kimyoviy tozalash)','Кызматтар комплекси (жылмалоо, керамика, химиялык тазалоо)'],
'До':['Oldin','Мурун'],'После':['Keyin','Кийин'],'Круглосуточно.':['Kecha-kunduz.','Күнү-түнү.'],'Круглосуточно':['Kecha-kunduz','Күнү-түнү'],'Фото наших работ.':['Ishlarimiz suratlari.','Биздин иштердин сүрөттөрү.'],
'Наличными, переводом с карты, по QR-коду.':['Naqd pul, kartadan oʻtkazma, QR-kod orqali.','Накталай, картадан которуу, QR-код менен.']
};
var PAY={'картой':['karta orqali','карта менен'],'наличными':['naqd pul','накталай'],'переводом с карты':['kartadan oʻtkazma','картадан которуу'],'по QR-коду':['QR-kod orqali','QR-код менен'],'через банк':['bank orqali','банк аркылуу']};
var SRC={'Яндекс Картах':['Yandex Xaritalar','Яндекс Карталар'],'Яндекс Карт':['Yandex Xaritalar','Яндекс Карталар'],'2ГИС':['2GIS','2ГИС']};
var CITY={'Ташкент':['Toshkent','Ташкент'],'Бишкек':['Bishkek','Бишкек']};
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
 MU=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],MK=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
var DAYS={'Пн':['Du','Дш'],'Вт':['Se','Шш'],'Ср':['Ch','Шр'],'Чт':['Pa','Бш'],'Пт':['Ju','Жм'],'Сб':['Sh','Иш'],'Вс':['Ya','Жк']};
function src(s){return SRC[s]?SRC[s][C]:s}
function lc(s){var k=Object.keys(T).find(function(x){return x.toLowerCase()===s.toLowerCase()});return k?T[k][C].toLowerCase():s}
function money(n,cur){return C?n+' '+(cur==='сум'?'сум':'сом')+'дон':n+' soʻmdan'}
var P=[
 [/^от ([\d\s ]+) ?(сум|сом)$/,function(m){return money(m[1].trim(),m[2])}],
 [/^Заявка · от ([\d\s ]+) ?(сум|сом)$/,function(m){return (C?'Арыз · ':'Ariza · ')+money(m[1].trim(),m[2])}],
 [/^Выбрано услуг: (\d+)$/,function(m){return (C?'Тандалган кызматтар: ':'Tanlangan xizmatlar: ')+m[1]}],
 [/^Готово · выбрано (\d+)$/,function(m){return (C?'Даяр · тандалды ':'Tayyor · tanlandi ')+m[1]}],
 [/^Наша работа, фото (\d+)$/,function(m){return (C?'Биздин иш, сүрөт ':'Bizning ish, surat ')+m[1]}],
 [/^Открыть фото (\d+)$/,function(m){return (C?'Сүрөттү ачуу ':'Suratni ochish ')+m[1]}],
 [/^Демо-концепт, не официальный сайт (.+)\. Удалим по первому запросу\.$/,function(m){return C?'Демо-концепция, '+m[1]+' расмий сайты эмес. Биринчи суроо боюнча өчүрөбүз.':'Demo-konsepsiya, '+m[1]+' rasmiy sayti emas. Birinchi soʻrov bilan oʻchiramiz.'}],
 [/^Фото работ (.+)\.$/,function(m){return C?m[1]+' иштеринин сүрөттөрү.':m[1]+' ishlari suratlari.'}],
 [/^([\d.]+) из 5 по (\d+) оценк\S+ в (.+)\. Отзывы дословно\.$/,function(m){return C?src(m[3])+': 5тен '+m[1]+', '+m[2]+' баа. Пикирлер сөзмө-сөз.':src(m[3])+': 5 dan '+m[1]+', '+m[2]+' ta baho. Sharhlar asl holida.'}],
 [/^Отзыв в (.+), (\d+) (\S+)( \d{4})?$/,function(m){var i=MON.indexOf(m[3]);if(i<0)return null;var y=m[4]?','+m[4]:'';return C?src(m[1])+' пикири, '+m[2]+'-'+MK[i]+y:src(m[1])+' sharhi, '+m[2]+'-'+MU[i]+y}],
 [/^Все (\d+) отзыв\S* в (.+) →$/,function(m){return C?src(m[2])+'дагы бардык '+m[1]+' пикир →':src(m[2])+'dagi barcha '+m[1]+' ta sharh →'}],
 [/^© (.+), (Ташкент|Бишкек)\.$/,function(m){return '© '+m[1]+', '+CITY[m[2]][C?1:0]+'.'}],
 [/^© (.+), (Ташкент|Бишкек)\. Данные из открытой карточки (.+)\. Это демо-концепт, не официальный сайт; удалим по первому запросу\.$/,function(m){return C?'© '+m[1]+', '+CITY[m[2]][1]+'. Маалыматтар '+src(m[3])+' ачык карточкасынан алынды. Бул демо-концепция, расмий сайт эмес; биринчи суроо боюнча өчүрөбүз.':'© '+m[1]+', '+CITY[m[2]][0]+'. Maʼlumotlar '+src(m[3])+' ochiq kartochkasidan olindi. Bu demo-konsepsiya, rasmiy sayt emas; birinchi soʻrov bilan oʻchiramiz.'}],
 [/^(.+)\. Маршрут по кнопке «Как доехать»\.$/,function(m){return C?m[1]+'. Жол «Кантип барса болот» баскычында.':m[1]+'. Yoʻnalish «Qanday borish mumkin» tugmasida.'}],
 [/^(.+): (.+), (Ташкент|Бишкек)$/,function(m){return m[1]+': '+lc(m[2])+', '+CITY[m[3]][C]}],
 [/^(Оплата: )?((?:картой|наличными|переводом с карты|по QR-коду|через банк)(?:, (?:картой|наличными|переводом с карты|по QR-коду|через банк))*)(\.?)$/i,function(m){var a=m[2].split(', ').map(function(w){var k=Object.keys(PAY).find(function(x){return x.toLowerCase()===w.toLowerCase()});return k?PAY[k][C]:w});var s=a.join(', ');if(!m[1])s=s.charAt(0).toUpperCase()+s.slice(1);return (m[1]?(C?'Төлөм: ':'Toʻlov: '):'')+s+m[3]}],
 [/^((?:Пн|Вт|Ср|Чт|Пт|Сб|Вс)[\s\S]*)$/,function(m){if(/[а-яё]{3,}/i.test(m[1].replace(/Пн|Вт|Ср|Чт|Пт|Сб|Вс/g,'')))return null;return m[1].replace(/Пн|Вт|Ср|Чт|Пт|Сб|Вс/g,function(d){return DAYS[d][C]})}],
 [/^Ориентировочные цены «от»\. Точная стоимость зависит от модели и состояния, пришлите марку в (WhatsApp|Telegram), мастер ответит\.$/,function(m){return C?'Болжолдуу баштапкы баалар. Так баасы модель менен абалына жараша, марканы '+m[1]+'ʼка жөнөтүңүз, уста жооп берет.':'Taxminiy boshlangʻich narxlar. Aniq narx model va holatga bogʻliq, markani '+m[1]+'ʼga yuboring, usta javob beradi.'}],
 [/^Это минимальные цены из прайса студии\. Точная стоимость зависит от модели и состояния, пришлите марку в (WhatsApp|Telegram), мастер ответит\.$/,function(m){return C?'Булар студиянын прайсындагы эң төмөнкү баалар. Так баасы модель менен абалына жараша, марканы '+m[1]+'ʼка жөнөтүңүз, уста жооп берет.':'Bular studiya narxlar roʻyxatidagi eng past narxlar. Aniq narx model va holatga bogʻliq, markani '+m[1]+'ʼga yuboring, usta javob beradi.'}],
 [/^Нажмите на услугу, отметьте нужное, увидите ориентир по цене и отправите заявку в (WhatsApp|Telegram) одним нажатием\.$/,function(m){return C?'Кызматты басып, керектүүсүн белгилеңиз, болжолдуу бааны көрөсүз жана арызды '+m[1]+'ʼка бир басуу менен жөнөтөсүз.':'Xizmatni bosing, keraklisini belgilang, taxminiy narxni koʻrasiz va arizani '+m[1]+'ʼga bir bosishda yuborasiz.'}],
 [/^Нажмите на услугу, отметьте нужное, увидите ориентир по цене и отправите заявку по телефону\.$/,function(){return C?'Кызматты басып, керектүүсүн белгилеңиз, болжолдуу бааны көрөсүз жана телефон аркылуу арыз калтырасыз.':'Xizmatni bosing, keraklisini belgilang, taxminiy narxni koʻrasiz va telefon orqali ariza qoldirasiz.'}],
 [/^Выберите услуги в калькуляторе, укажите марку и модель и нажмите «Отправить в (WhatsApp|Telegram)»\. Расчёт придёт в чат\.$/,function(m){return C?'Калькулятордон кызматтарды тандап, марка менен моделди жазып, «'+m[1]+'ʼка жөнөтүү» баскычын басыңыз. Эсеп чатка келет.':'Kalkulyatorda xizmatlarni tanlang, marka va modelni kiriting va «'+m[1]+'ʼga yuborish»ni bosing. Hisob chatga keladi.'}]
];
function tr(s){var t=s.trim();if(!t||!/[а-яё]/i.test(t))return null;if(T[t])return s.replace(t,T[t][C]);
 for(var i=0;i<P.length;i++){var m=t.match(P[i][0]);if(m){var r=P[i][1](m);if(r)return s.replace(t,r)}}return null}
var ORIG=new WeakMap(),AO=new WeakMap(),lang='ru',busy=false;
function skip(n){var e=n.nodeType===1?n:n.parentNode;return !e||e.closest('script,style,.lsw,.logo,h1>span:not(.k)')||(e.closest('.rv')&&!e.closest('.rvc'))}
function each(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,list=[];while((n=w.nextNode()))list.push(n);
 list.forEach(function(n){if(skip(n))return;if(lang==='ru'){if(ORIG.has(n)){n.nodeValue=ORIG.get(n);ORIG.delete(n)}return}
  var src=ORIG.has(n)?ORIG.get(n):n.nodeValue,r=tr(src);if(r!=null){if(!ORIG.has(n))ORIG.set(n,src);if(n.nodeValue!==r)n.nodeValue=r}});
 (root.querySelectorAll?root.querySelectorAll('[placeholder],[aria-label],[alt],[title]'):[]).forEach(function(e){if(e.closest('.rv,.lsw'))return;
  ['placeholder','aria-label','alt','title'].forEach(function(a){if(!e.hasAttribute(a))return;var o=AO.get(e)||{};
   if(lang==='ru'){if(a in o){e.setAttribute(a,o[a]);delete o[a]}return}
   var s=a in o?o[a]:e.getAttribute(a),r=tr(s);if(r!=null){o[a]=s;AO.set(e,o);e.setAttribute(a,r)}})})}
var T0=document.title;
function apply(){busy=true;each(document.body);document.title=lang==='ru'?T0:(tr(T0)||T0);document.documentElement.lang=lang==='ru'?'ru':L2;
 document.querySelectorAll('.lsw button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang)});busy=false}
new MutationObserver(function(ms){if(busy||lang==='ru')return;busy=true;ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===3){var r=!skip(n)&&tr(n.nodeValue);if(r){ORIG.set(n,n.nodeValue);n.nodeValue=r}}else if(n.nodeType===1)each(n)});
 if(m.type==='characterData'&&!skip(m.target)){var r=tr(m.target.nodeValue);if(r){ORIG.set(m.target,m.target.nodeValue);m.target.nodeValue=r}}});busy=false})
 .observe(document.body,{childList:true,subtree:true,characterData:true});
var st=document.createElement('style');st.textContent='.lsw{display:inline-flex;flex:none;border:1px solid var(--line,rgba(255,255,255,.18));border-radius:999px;padding:2px;gap:2px;margin-right:6px;align-self:center}@media(max-width:420px){.lsw button{padding:6px 7px!important;min-width:28px!important}.lsw{margin-right:2px!important}}.lsw button{font:600 12px/1 Manrope,system-ui,sans-serif;letter-spacing:.04em;color:var(--mu,#9aa0a8);background:none;border:0;border-radius:999px;padding:7px 9px;cursor:pointer;min-width:34px}.lsw button[aria-pressed="true"]{background:var(--tx,#eef1f4);color:#0b0c0e}.lsw button:focus-visible{outline:2px solid var(--ac,#ccc);outline-offset:1px}';
document.head.appendChild(st);
var box=document.createElement('div');box.className='lsw';box.setAttribute('role','group');box.setAttribute('aria-label','Язык / Til');
[['ru','RU'],[L2,L2==='ky'?'KG':'UZ']].forEach(function(x){var b=document.createElement('button');b.type='button';b.dataset.l=x[0];b.textContent=x[1];b.onclick=function(){lang=x[0];try{localStorage.setItem('lang',lang)}catch(e){}apply();fit();unsl();setTimeout(unsl,300)};box.appendChild(b)});
var hc=document.querySelector('header .hcon')||document.querySelector('header');hc.insertBefore(box,hc.firstChild);
function fit(){var h=box.closest('header');if(!h)return;var lg=h.querySelector('.logo');if(!lg)return;lg.style.fontSize='';var fs=parseFloat(getComputedStyle(lg).fontSize),i=0;
 while(h.scrollWidth>h.clientWidth+1&&fs>10&&i<20){fs-=1;lg.style.fontSize=fs+'px';i++}
 var r=[].reduce.call(h.querySelectorAll('*'),function(m,e){return Math.max(m,e.getBoundingClientRect().right)},0);i=0;
 while(r>document.documentElement.clientWidth+1&&fs>10&&i<20){fs-=1;lg.style.fontSize=fs+'px';r=[].reduce.call(h.querySelectorAll('*'),function(m,e){return Math.max(m,e.getBoundingClientRect().right)},0);i++}}
function unsl(){for(var e=box.parentElement;e&&e!==document.body;e=e.parentElement)if(e.scrollLeft)e.scrollLeft=0}
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
try{var s=localStorage.getItem('lang');if(s===L2)lang=L2}catch(e){}
apply();fit();unsl();setTimeout(unsl,300);
})();
