const menu = [
    {
        id: 1,
        kind:'کافه',
        title:'فانتاریو',
        category: 'گازدار',
        price: 185000,
        img: './images/Fantario.png',
        desc: 'اب پرتقال، فانتا'
    }, 
    {
        id: 2,
        kind:'کافه',
        title:'کوک دریم',
        category: 'گازدار',
        price: 185000,
        img: './images/Coke_Dream.png',
        desc: 'پیناکولادا، لیمو، کوکا'
    },
    {
        id: 3,
        kind:'کافه',
        title:'شیک نوتلا',
        category: 'شیک',
        price: 529000,
        img: './images/Nutella_Shake.png',
        desc: 'بستنی، وانیل، نوتلا'
    },
    {
        id: 4,
        kind:'کافه',
        title:'آواکونات',
        category: 'شیک',
        price: 640000,
        img: './images/Avaconut.png',
        desc: 'بستنی، وانیل، آواکادو، سیروپ نارگیل، پودر نارگیل'
    },
    {
        id: 5,
        kind:'کافه',
        title:'وافل',
        category: 'دسر',
        price: 700000,
        img: './images/Waffle.png',
        desc: 'وافل'
    },
    {
        id: 6,
        kind:'کافه',
        title:'تارت تیرامیسو',
        category: 'دسر',
        price: 760000,
        img: './images/Tiramisu_Tart.png',
        desc: ''
    },
    {
        id: 7,
        kind:'کافه',
        title:'شیک کلاسیک',
        category: 'شیک',
        price: 445000,
        img: './images/Classic_Shake.png',
        desc: 'بستنی، وانیل، شیر'
    },
     {
        id: 8,
        kind:'کافه',
        title:'هپی اسپرایت',
        category: 'گازدار',
        price: 185000,
        img: './images/Happy_Sprite.png',
        desc: 'اسپرایت، لیمو، نعنا'
    },
    {
        id: 9,
        kind:'کافه',
        title:'لیموناد',
        category: 'ماکتیل',
        price: 350000,
        img: './images/Lemonade.png',
        desc: 'سودا، لیمو، سیمپل سیروپ'
    },
    {
        id: 10,
        kind:'کافه',
        title:'بلادی',
        category: 'ماکتیل',
        price: 436000,
        img: './images/Bloody.png',
        desc: 'سس ناندوز، آب گوجه، پوره توت فرنگی، آبلیمو'
    },
    {
        id: 11,
        kind:'کافه',
        title:'دریا',
        category: 'ماکتیل',
        price: 436000,
        img: './images/Ocean.png',
        desc: 'شیرنارگیل، لیمو، آلوعه ورا، اسپیرولینا، پیناکولادا، توت فرنگی'
    },
    {
        id: 12,
        kind:'کافه',
        title:'چای سرد کلاسیک',
        category: 'ماکتیل',
        price: 370000,
        img: './images/Classic_Iced_Tea.png',
        desc: 'چای سیاه سرد دم، عصاره لیمو، سیروپ سیمپل'
    },
    {
        id: 13,
        kind:'کافه',
        title:'باسیل موجیتو',
        category: 'ماکتیل',
        price: 465000,
        img: './images/Basil_Mojito.png',
        desc: 'ریحون ایتالیایی، لیمو، نعنا، سیروپ شکر'
    },
    {
        id: 14,
        kind:'کافه',
        title:'لته',
        category: 'قهوه',
        price: 300000,
        img: './images/Latte.png',
        desc: 'اسپرسو به همراه شیر بخار دیده'
    },
    {
        id: 15,
        kind:'کافه',
        title:'کاپوچینو',
        category: 'قهوه',
        price: 290000,
        img: './images/Cappuccino.png',
        desc: 'اسپرسو به همراه شیر بخار دیده'
    },
    {
        id: 16,
        kind:'کافه',
        title:'اسپرسو',
        category: 'قهوه',
        price: 272000,
        img: './images/Espresso.png',
        desc: 'اسپرسو'
    },
    {
        id: 17,
        kind:'کافه',
        title:'امریکانو',
        category: 'قهوه',
        price: 290000,
        img: './images/Americano.png',
        desc: 'اسپرسو به همراه آبجوش'
    },
    {
        id: 18,
        kind:'کافه',
        title:'آیس لته',
        category: 'قهوه سرد',
        price: 345000,
        img: './images/Iced_Latte.png',
        desc: 'اسپرسو به همراه شیر و یخ'
    },
    {
        id: 19,
        kind:'کافه',
        title:'آیس موکا',
        category: 'قهوه سرد',
        price: 350000,
        img: './images/Iced_Mocha.png',
        desc: 'اسپرسو به همراه سس شکلات و شیر و یخ'
    },
    {
        id: 20,
        kind:'کافه',
        title:'آیس کوکو',
        category: 'قهوه سرد',
        price: 400000,
        img: './images/Iced_Coco.png',
        desc: 'شیر نارگیل به همراه اسپرسو و سیروپ نارگیل'
    },
    {
        id: 21,
        kind:'کافه',
        title:'آفوگاتو',
        category: 'قهوه سرد',
        price: 370000,
        img: './images/Affogato.png',
        desc: 'اسپرسو و اسکوپ بستنی'
    },
    {
        id: 22,
        kind:'رستوران',
        title:'سوپ یایلا',
        category: 'پیش غذا',
        price: 390000,
        img: './images/Yayla_Soup.png',
        desc: 'ترکیبی از برنج، ماست چکیده، آب مرغ، نعنا داغ و سیر داغ'
    },
    {
        id: 23,
        kind:'رستوران',
        title:'هوموص',
        category: 'پیش غذا',
        price: 730000,
        img: './images/Hummus.png',
        desc: 'ترکیبی از نخود، ارده، سیر، ادویه های مدیترانه‌ای و روغن زیتون'
    },
    {
        id: 24,
        kind:'رستوران',
        title:'مرغ کریسپی',
        category: 'پیش غذا',
        price: 950000,
        img: './images/Crispy_Chicken.png',
        desc: 'چهار تیکه فیله مرغ سوخاری به همراه سیب‌زمینی'
    },
    {
        id: 25,
        kind:'رستوران',
        title:'استیک گاردن',
        category: 'سالاد',
        price: 1000045,
        img: './images/Steak_Garden.png',
        desc: 'کاهو‌پیچ، لیتل جم، گوجه خشک، قارچ بلانچ و ذرت شیرین به همراه فیله گوشت مرینیت شده سرو با سس خردل عسل'
    },
    {
        id: 26,
        kind:'رستوران',
        title:'کباب ترش',
        category: 'غذای ایرانی',
        price: 1000045,
        img: './images/Torsh_Kabab.png',
        desc: 'فیله گوساله طعم‌دار شده با گردو و رب انار، گوجه کبابی و فلفل کبابی'
    },




    

]

export default menu