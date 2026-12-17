// =========================================================================
// 1. CURRICULUM DATA: 10 SECTIONS x 15 QUESTIONS (4 OPTIONS EACH) + Q&A
// =========================================================================
const UNLOCK_COST = 100;
const CORRECT_POINTS = 5;
const WRONG_POINTS = 2;
const PERFECT_BONUS = 20;

const SECTIONS = [
  {
    id: 1,
    level: "1-daraja • Eng boshlang'ich",
    title: "Reactga ilk qadam va JSX",
    shortDesc: "React nima, oddiy komponent yaratish, JSX da HTML yozish va o'zgaruvchi chiqarish.",
    unlockedByDefault: true,
    lesson: {
      summary: "React — bu saytning ko'rinadigan qismini (tugmalar, kartalar, menyular) kichik bo'laklarga — komponentlarga bo'lib yasash uchun JavaScript kutubxonasi.",
      code: `function Salom() {\n  const ism = "Ali";\n  return (\n    <div className="quti">\n      <h1>Salom, {ism}!</h1>\n      <p>Reactga xush kelibsiz</p>\n    </div>\n  );\n}`,
      points: [
        "Komponent — bu HTML qaytaradigan oddiy JavaScript funksiyasi.",
        "Komponent nomi har doim Katta harf bilan boshlanadi (Salom, Tugma, Karta).",
        "JSX ichida oddiy HTML dagi 'class' o'rniga 'className' yoziladi.",
        "O'zgaruvchi yoki hisob-kitobni chiqarish uchun jingalak qavs { } ishlatiladi: {ism}, {2 + 2}."
      ]
    },
    qa: [
      { q: "React nima?", a: "Saytlarning chiroyli ko'rinishini (tugma, karta, sahifa) tez va oson yasash uchun JavaScript kutubxonasi." },
      { q: "Komponent nima?", a: "Saytning bitta kichik bo'lagi (masalan, faqat tugma yoki faqat sarlavha). Uni bir marta yozib, ko'p joyda ishlatish mumkin." },
      { q: "JSX nima?", a: "JavaScript kodi ichida xuddi HTML ga o'xshash teglar (<h1>, <div>) yozish usuli." },
      { q: "Nega class o'rniga className yoziladi?", a: "Chunki JavaScript tilida 'class' so'zi boshqa maqsadda band qilingan, shuning uchun React da 'className' ishlatiladi." }
    ],
    questions: [
      { q: "React nima uchun ishlatiladi?", opts: ["Kompyuterga o'yin o'rnatish uchun", "Veb-saytning ko'rinadigan qismini (interfeysni) yasash uchun", "Faqat rasm chizish uchun", "Telefonni zaryadlash uchun"], c: 1, exp: "React foydalanuvchi ko'radigan tugma, menyu va sahifalarni (UI) yasash uchun ishlatiladi." },
      { q: "Reactni qaysi mashhur kompaniya yaratgan?", opts: ["Google", "Meta (Facebook)", "Apple", "Samsung"], c: 1, exp: "React dastlab Facebook (hozirgi Meta) dasturchilari tomonidan yaratilgan." },
      { q: "React da oddiy funksional komponent qanday yaratiladi?", opts: ["JavaScript funksiyasi sifatida", "Faqat CSS fayl ichida", "Word hujjatda", "Rasm faylida"], c: 0, exp: "React komponenti bu JSX (HTML ga o'xshash kod) qaytaruvchi oddiy JavaScript funksiyasidir." },
      { q: "Komponent nomi qanday harf bilan boshlanishi kerak?", opts: ["Kichik harf bilan (salom)", "Katta harf bilan (Salom)", "Raqam bilan (1Salom)", "Farqi yo'q"], c: 1, exp: "React oddiy HTML teglardan (<div>, <p>) ajratish uchun komponent nomini Katta harf bilan boshlaydi." },
      { q: "Yaratilgan <Tugma /> komponentini sahifada necha marta ishlatish mumkin?", opts: ["Faqat 1 marta", "Ko'pi bilan 2 marta", "Istalgancha ko'p marta", "Umuman ishlatib bo'lmaydi"], c: 2, exp: "Komponentlarning asosiy qulayligi — bir marta yozib, istalgancha qayta ishlatishdir." },
      { q: "JSX da HTML dagi 'class' atributi o'rniga nima yoziladi?", opts: ["class", "className", "styleName", "myClass"], c: 1, exp: "JSX da har doim className='...' deb yoziladi." },
      { q: "const ism = 'Vali'; bo'lsa, JSX ichida 'Vali' so'zini qanday chiqaramiz?", opts: ["<p>ism</p>", "<p>{ism}</p>", "<p>[ism]</p>", "<p>(ism)</p>"], c: 1, exp: "Jingalak qavs {ism} ichiga yozilsa, React uning qiymatini ('Vali') chiqaradi." },
      { q: "<p>Natija: {2 + 3}</p> ekranga nimani chiqaradi?", opts: ["Natija: 2 + 3", "Natija: 5", "Natija: {2 + 3}", "Xato beradi"], c: 1, exp: "Jingalak qavs { } ichidagi JavaScript hisob-kitobi bajarilib, ekranga 5 chiqadi." },
      { q: "JSX da ikkita elementni (<h1> va <p>) yonma-yon qaytarish uchun ularni nimaga o'rash kerak?", opts: ["Bitta umumiy ota tegga (masalan <div>...</div>)", "Hech narsaga o'rash shart emas", "Faqat <head> ga", "Faqat <table> ga"], c: 0, exp: "Komponent har doim bitta umumiy ota element (masalan <div> yoki <>...</>) qaytarishi kerak." },
      { q: "JSX da <img src='rasm.jpg'> tegi qanday yopilishi kerak?", opts: ["Yopish shart emas", "<img src='rasm.jpg' /> (oxirida / bilan)", "</img> deb alohida", "Yopib bo'lmaydi"], c: 1, exp: "JSX da barcha toq teglar oxirida /> belgisi bilan yopilishi shart." },
      { q: "Quyidagilardan qaysi biri to'g'ri yozilgan React komponenti?", opts: ["function header() { return <h1>Salom</h1>; }", "function Header() { return <h1>Salom</h1>; }", "function 1Header() { return <h1>Salom</h1>; }", "Header() = <h1>Salom</h1>"], c: 1, exp: "Header katta harf bilan boshlangan va return ichida JSX qaytaryapti." },
      { q: "JSX da izoh (comment) qanday yoziladi?", opts: ["<!-- izoh -->", "{/* izoh */}", "// izoh", "# izoh"], c: 1, exp: "JSX ichida izohlar {/* izoh */} ko'rinishida yoziladi." },
      { q: "Komponent ekranga ko'rinishi uchun funksiya oxirida qaysi so'z yoziladi?", opts: ["print", "return", "show", "echo"], c: 1, exp: "return kalit so'zi komponent nima chizishini React ga qaytaradi." },
      { q: "Salom() funksiyasini JSX ichida komponent sifatida qanday chaqiramiz?", opts: ["<Salom />", "Salom()", "{Salom}", "[Salom]"], c: 0, exp: "Komponentlar HTML teglariga o'xshab <Salom /> ko'rinishida chaqiriladi." },
      { q: "React kodini brauzerda ko'rish uchun loyihada odatda qaysi buyruq ishga tushiriladi?", opts: ["npm start (yoki npm run dev)", "npm delete", "git close", "html open"], c: 0, exp: "npm start yoki npm run dev loyihani mahalliy serverda ochib beradi." }
    ]
  },
  {
    id: 2,
    level: "2-daraja • Oson",
    title: "Props — komponentga ma'lumot uzatish",
    shortDesc: "Props nima, komponentga matn va son uzatish hamda uni ekranda ko'rsatish.",
    unlockedByDefault: false,
    lesson: {
      summary: "Props — bu komponentga tashqaridan beriladigan ma'lumotlar (xuddi HTML tegidagi atributlar kabi). Masalan, bitta <Salom /> komponentiga har xil ism berish mumkin.",
      code: `function Salom({ ism, yosh }) {\n  return <p>Salom, {ism}! Yoshingiz: {yosh}</p>;\n}\n\n// Ishlatilishi:\n<Salom ism="Madina" yosh={20} />`,
      points: [
        "Props ota komponentdan bola komponentga uzatiladi.",
        "Matn (String) qo'shtirnoq bilan beriladi: ism='Ali'.",
        "Son (Number) jingalak qavs bilan beriladi: yosh={20}.",
        "Bola komponent o'ziga kelgan props qiymatini o'zgartirmasligi kerak."
      ]
    },
    qa: [
      { q: "Props nima?", a: "Komponentga tashqaridan uzatiladigan ma'lumotlar (parametrlar). Masalan, foydalanuvchi ismi yoki tugma matni." },
      { q: "Matn va son prop qanday farq bilan uzatiladi?", a: "Matn qo'shtirnoq ichida (ism='Ali'), son esa jingalak qavs ichida (yosh={20}) yoziladi." },
      { q: "Bola komponent kelgan props ni o'zgartira oladimi?", a: "Yo'q, props faqat o'qish uchun beriladi." },
      { q: "props.children nima?", a: "Komponent ochuvchi va yopuvchi teglari orasiga yozilgan ichki matn yoki teglar." }
    ],
    questions: [
      { q: "Props so'zi nimaning qisqartmasi?", opts: ["Programs", "Properties (xususiyatlar)", "Projects", "Photos"], c: 1, exp: "Props — Properties (xususiyatlar) so'zidan olingan." },
      { q: "Props qaysi tomondan qaysi tomonga uzatiladi?", opts: ["Boladan otaga", "Otadan bolaga", "Faqat pastdan yuqoriga", "Tasodifiy"], c: 1, exp: "React da props har doim ota komponentdan bola komponentga uzatiladi." },
      { q: "<Tugma matn='Saqlash' /> da 'Saqlash' nima?", opts: ["State", "Prop", "Hook", "CSS"], c: 1, exp: "Komponentga atribut sifatida berilgan matn='Saqlash' bu prop dir." },
      { q: "<Talaba yosh={18} /> da 18 qanday turda uzatilmoqda?", opts: ["Matn (String)", "Son (Number)", "Mantiqiy (Boolean)", "Massiv"], c: 1, exp: "Jingalak qavs {18} ichida yozilgani uchun u Number (son) sifatida uzatiladi." },
      { q: "function Karta({ sarlavha }) ko'rinishida yozish nimani anglatadi?", opts: ["Xato sintaksis", "Props ichidan 'sarlavha' ni to'g'ridan-to'g'ri ajratib olish", "Yangi state yaratish", "CSS qo'shish"], c: 1, exp: "Bu destructuring deyiladi va props.sarlavha o'rniga qisqacha sarlavha yozish imkonini beradi." },
      { q: "Bola komponent o'ziga kelgan props qiymatini o'zgartirishi mumkinmi?", opts: ["Ha, bemalol", "Yo'q, props faqat o'qish uchun (o'zgarmas)", "Faqat son bo'lsa", "Ha, = belgisi bilan"], c: 1, exp: "Props faqat o'qish uchun beriladi, uni o'zgartirib bo'lmaydi." },
      { q: "<Quti><p>Ichki matn</p></Quti> da <p>Ichki matn</p> qaysi prop orqali olinadi?", opts: ["props.text", "props.children", "props.inside", "props.body"], c: 1, exp: "Teglar orasiga yozilgan hamma narsa maxsus 'children' propida keladi." },
      { q: "Agar prop berilmasa, unga boshlang'ich (default) qiymat qanday beriladi?", opts: ["function Btn({ rang = 'ko\'k' })", "function Btn({ rang : 'ko\'k' })", "default rang = 'ko\'k'", "Berib bo'lmaydi"], c: 0, exp: "Parametrda = belgisi bilan standart qiymat berish mumkin." },
      { q: "Bitta komponentga nechta prop berish mumkin?", opts: ["Faqat 1 ta", "Ko'pi bilan 2 ta", "Cheklanmagan (keragicha)", "Faqat 3 ta"], c: 2, exp: "Komponentga kerakli bo'lgan istalgancha prop uzatish mumkin." },
      { q: "Tugma bosilganda ishlaydigan funksiyani ham prop qilib uzatsa bo'ladimi?", opts: ["Yo'q, faqat matn uzatiladi", "Ha, masalan bosish={handleClick}", "Faqat raqam uzatiladi", "Faqat rasm uzatiladi"], c: 1, exp: "Funksiyalarni ham xuddi matn yoki son kabi prop sifatida uzatish mumkin." },
      { q: "<Input disabled /> kabi qiymatsiz yozilgan prop nimani bildiradi?", opts: ["disabled={false}", "disabled={true}", "Xato beradi", "disabled='null'"], c: 1, exp: "Qiymatsiz yozilgan atribut avtomatik true bo'ladi." },
      { q: "Agar komponentga kutilgan prop uzatilmasa va default qiymat bo'lmasa, u nima bo'ladi?", opts: ["0", "undefined", "100", "true"], c: 1, exp: "Uzatilmagan prop JavaScript qoidasiga ko'ra undefined bo'ladi." },
      { q: "<Salom ism='Olim' /> da ism ning turi nima?", opts: ["Number", "String (matn)", "Boolean", "Object"], c: 1, exp: "Qo'shtirnoq ichida berilgan qiymat String hisoblanadi." },
      { q: "Bitta <Mahsulot /> komponentiga turli nom va narx berib, 10 ta har xil karta yasash nimaning yordamida bo'ladi?", opts: ["Props yordamida", "10 ta alohida fayl ochish bilan", "Faqat HTML bilan", "Database bilan"], c: 0, exp: "Props bitta komponentni har xil ma'lumotlar bilan qayta ishlatish imkonini beradi." },
      { q: "Obyektdagi barcha maydonlarni bittada prop qilib uzatishning qisqa yo'li?", opts: ["<Karta {...user} />", "<Karta {user} />", "<Karta user* />", "<Karta [user] />"], c: 0, exp: "Uch nuqta {...user} obyektning barcha maydonlarini prop qilib uzatadi." }
    ]
  },
  {
    id: 3,
    level: "3-daraja • O'rtacha-oson",
    title: "useState hooki va holat (State)",
    shortDesc: "useState bilan ishlash, ekrandagi qiymatni o'zgartirish va qayta chizish.",
    unlockedByDefault: false,
    lesson: {
      summary: "useState — komponentga o'zgaruvchan xotira beruvchi React vositasi (hook). Masalan, tugma necha marta bosilganini sanash yoki modalni ochib-yopish uchun ishlatiladi.",
      code: `import { useState } from 'react';\n\nfunction Hisoblagich() {\n  const [son, setSon] = useState(0);\n  return (\n    <button onClick={() => setSon(son + 1)}>\n      Bosildi: {son}\n    </button>\n  );\n}`,
      points: [
        "useState(0) ikki narsa qaytaradi: hozirgi qiymat (son) va uni o'zgartiruvchi funksiya (setSon).",
        "Qiymatni hech qachon son = 5 deb to'g'ridan-to'g'ri o'zgartirmang, faqat setSon(5) ishlating.",
        "setSon chaqirilganda React ekranni avtomatik yangilaydi.",
        "Hooklar faqat komponentning eng yuqori qismida chaqiriladi (if yoki for ichida emas)."
      ]
    },
    qa: [
      { q: "useState nima qaytaradi?", a: "Ikki elementli massiv: joriy qiymat va uni yangilovchi funksiya ([son, setSon])." },
      { q: "Nega oddiy let o'zgaruvchi o'rniga useState ishlatiladi?", a: "Oddiy o'zgaruvchi o'zgarganda React ekranni yangilamaydi, useState esa ekranni darhol yangilaydi." },
      { q: "State ni to'g'ridan-to'g'ri o'zgartirish (son = son + 1) mumkinmi?", a: "Yo'q! Har doim setSon(...) funksiyasi orqali o'zgartirish kerak." },
      { q: "Massiv state ga yangi element qanday qo'shiladi?", a: "Eski massivdan nusxa olib: setList([...list, yangiElement])." }
    ],
    questions: [
      { q: "useState qayerdan import qilinadi?", opts: ["'react-dom'", "'react'", "'react-router'", "'state-js'"], c: 1, exp: "useState React ning asosiy paketidan ('react') import qilinadi." },
      { q: "const [son, setSon] = useState(10) da 10 nimani bildiradi?", opts: ["Maksimal son", "Boshlang'ich qiymat", "Xato kodi", "Qadam soni"], c: 1, exp: "useState ichiga yozilgan qiymat state ning boshlang'ich qiymatidir." },
      { q: "State qiymati o'zgarganda React nima qiladi?", opts: ["Sahifani to'liq qayta yuklaydi (F5)", "Shu komponentni ekranda qayta chizadi (re-render)", "Hech narsa qilmaydi", "Kompyuterni o'chiradi"], c: 1, exp: "State yangilanganda React faqat kerakli komponentni qayta chizadi." },
      { q: "State ni to'g'ri yangilash usuli qaysi?", opts: ["son = son + 1", "setSon(son + 1)", "useState(son + 1)", "son++"], c: 1, exp: "Faqat setter funksiya (setSon) orqali yangilash ekranni o'zgartiradi." },
      { q: "Oldingi qiymatga qarab yangilashning eng ishonchli yo'li qaysi?", opts: ["setSon(prev => prev + 1)", "son += 1", "setSon(prev + 1)", "useState(prev + 1)"], c: 0, exp: "Callback (prev => prev + 1) har doim eng oxirgi qiymatni olib oshiradi." },
      { q: "useState ni if sharti ichida yozish mumkinmi?", opts: ["Ha, har doim", "Yo'q, Hooklarni if/for ichida chaqirish taqiqlangan", "Faqat else ichida", "Faqat loop ichida"], c: 1, exp: "Hooklar har doim komponentning eng yuqori qismida, shartsiz chaqirilishi kerak." },
      { q: "Massiv state ga yangi element qo'shishning to'g'ri yo'li?", opts: ["items.push(yangi)", "setItems([...items, yangi])", "items[0] = yangi", "setItems(items.push(yangi))"], c: 1, exp: "[...items, yangi] eski elementlarni saqlab, yangi massiv yaratadi." },
      { q: "Obyekt state ning faqat yoshini (age) o'zgartirish qanday yoziladi?", opts: ["setUser({ age: 25 })", "setUser({ ...user, age: 25 })", "user.age = 25", "setUser(age = 25)"], c: 1, exp: "...user qolgan maydonlarni (masalan ismni) saqlab qoladi, age esa yangilanadi." },
      { q: "Bitta komponentda nechta useState ishlatish mumkin?", opts: ["Faqat 1 ta", "Ko'pi bilan 2 ta", "Istalgancha ko'p", "Faqat 5 ta"], c: 2, exp: "Kerakli bo'lgan har bir ma'lumot uchun alohida useState ochish mumkin." },
      { q: "Ochiq/yopiq holatni (true/false) teskarisiga almashtirish qanday yoziladi?", opts: ["setOpen(!open)", "setOpen(open = false)", "open = !open", "setOpen('false')"], c: 0, exp: "!open joriy boolean qiymatni teskarisiga (true -> false) almashtiradi." },
      { q: "Agar state qiymati allaqachon 5 bo'lsa va setSon(5) chaqirilsa nima bo'ladi?", opts: ["Xato chiqadi", "Qiymat o'zgarmagani uchun React ortiqcha qayta chizmaydi", "Qiymat 0 ga tushadi", "Cheksiz sikl bo'ladi"], c: 1, exp: "Qiymat bir xil bo'lsa, React ekranni qayta chizib o'tirmaydi." },
      { q: "State qiymati brauzer sahifasi yangilanganda (F5) saqlanib qoladimi?", opts: ["Ha, avtomatik", "Yo'q, xotiradan o'chadi (saqlash uchun localStorage kerak)", "Faqat matn saqlanadi", "Ha, serverda turadi"], c: 1, exp: "State vaqtinchalik xotirada turadi; doimiy saqlash uchun localStorage yoki backend kerak." },
      { q: "O'zgartiruvchi funksiya nomi odatda qanday yoziladi?", opts: ["change + Nomi", "set + Nomi (masalan setIsm)", "update + Nomi", "get + Nomi"], c: 1, exp: "React da [ism, setIsm] tarzida nomlash standart hisoblanadi." },
      { q: "useState([]) deganda boshlang'ich qiymat nima bo'ladi?", opts: ["Bo'sh matn", "Bo'sh massiv", "Nol raqami", "Bo'sh obyekt"], c: 1, exp: "[] — bo'sh massiv demakdir, odatda ro'yxatlar uchun ishlatiladi." },
      { q: "Matn kiritish maydoni (input) qiymatini saqlash uchun odatda boshlang'ich state nima bo'ladi?", opts: ["useState('') (bo'sh matn)", "useState(0)", "useState([])", "useState(true)"], c: 0, exp: "Input matn bo'lgani uchun boshlang'ich qiymat sifatida bo'sh matn '' beriladi." }
    ]
  },
  {
    id: 4,
    level: "4-daraja • O'rtacha",
    title: "Hodisalar (Events) va Formalar",
    shortDesc: "onClick, onChange, onSubmit, Controlled Components va e.preventDefault().",
    unlockedByDefault: false,
    lesson: {
      summary: "React da hodisalar camelCase da yoziladi (onClick, onChange). Formalarda input qiymatini state bilan bog'lash 'Controlled Component' deyiladi.",
      code: `const [matn, setMatn] = useState("");\n\nconst yuborish = (e) => {\n  e.preventDefault();\n  console.log(matn);\n};\n\n<form onSubmit={yuborish}>\n  <input value={matn} onChange={(e) => setMatn(e.target.value)} />\n</form>`,
      points: [
        "HTML dagi onclick o'rniga React da onClick ishlatiladi.",
        "onClick={fn()} emas, onClick={fn} yoki onClick={() => fn(id)} yozing (aks holda darhol ishlab ketadi!).",
        "Formani yuborishda sahifa yangilanib ketmasligi uchun e.preventDefault() chaqiriladi.",
        "Input value={state} va onChange bilan boshqarilsa, bu Controlled Input deyiladi."
      ]
    },
    qa: [
      { q: "Nega onClick={handleClick()} xato hisoblanadi?", a: "Qavs () qo'yilsa funksiya tugma bosilishini kutmasdan render vaqtida darhol ishlab ketadi." },
      { q: "e.target.value nimani beradi?", a: "Foydalanuvchi input maydoniga kiritgan joriy matn qiymatini." },
      { q: "e.preventDefault() nima uchun kerak?", a: "Form submit bo'lganda brauzerning sahifani qayta yuklash (reload) harakatini to'xtatish uchun." },
      { q: "Controlled Component nima?", a: "Qiymati (value) React state tomonidan to'liq boshqariladigan forma elementi." }
    ],
    questions: [
      { q: "React da tugma bosilishi hodisasi qanday yoziladi?", opts: ["onclick", "onClick", "on-click", "clickEvent"], c: 1, exp: "React hodisalari camelCase uslubida yoziladi: onClick." },
      { q: "onClick={salom()} deb yozilsa nima sodir bo'ladi?", opts: ["Tugma bosilganda ishlaydi", "Komponent render bo'lishi bilan darhol ishlab ketadi", "Hech narsa bo'lmaydi", "Sintaksis xatosi"], c: 1, exp: "Funksiya havolasi emas, chaqiruvi berilgani uchun render paytida ishlaydi." },
      { q: "Tugma bosilganda funksiyaga argument (masalan id) uzatishning to'g'ri yo'li?", opts: ["onClick={ochir(5)}", "onClick={() => ochir(5)}", "onClick={ochir: 5}", "onClick='ochir(5)'"], c: 1, exp: "Arrow funksiya ichida chaqirish bosilgandagina ishlashini ta'minlaydi." },
      { q: "Input o'zgarganda yangi matnni olish uchun qaysi xususiyat o'qiladi?", opts: ["e.value", "e.target.value", "e.input.text", "e.current"], c: 1, exp: "Hodisa obyektidagi e.target.value input qiymatini beradi." },
      { q: "Form yuborilganda sahifa yangilanishini nima to'xtatadi?", opts: ["e.stop()", "e.preventDefault()", "return false", "e.cancel()"], c: 1, exp: "e.preventDefault() formaning standart reload xatti-harakatini to'xtatadi." },
      { q: "Checkbox holatini olish uchun e.target dan qaysi xususiyat olinadi?", opts: ["e.target.value", "e.target.checked", "e.target.selected", "e.target.active"], c: 1, exp: "Checkbox uchun true/false qiymat e.target.checked da bo'ladi." },
      { q: "Controlled input ning ikkita asosiy atributi qaysilar?", opts: ["name va id", "value va onChange", "type va placeholder", "ref va defaultValue"], c: 1, exp: "value state dan olinadi, onChange esa state ni yangilaydi." },
      { q: "React dagi hodisa obyekti (e) nima deb ataladi?", opts: ["NativeEvent", "SyntheticEvent", "VirtualEvent", "DomEvent"], c: 1, exp: "React barcha brauzerlarda bir xil ishlashi uchun SyntheticEvent beradi." },
      { q: "Forma yuborish hodisasi qaysi tegda yozilgani ma'qul?", opts: ["<button onSubmit>", "<form onSubmit>", "<input onSubmit>", "<div onSubmit>"], c: 1, exp: "onSubmit <form> tegiga qo'yiladi, shunda Enter bosganda ham ishlaydi." },
      { q: "Hodisa ota elementga tarqalishini (bubbling) nima to'xtatadi?", opts: ["e.preventDefault()", "e.stopPropagation()", "e.stopBubble()", "e.halt()"], c: 1, exp: "e.stopPropagation() hodisaning yuqoriga tarqalishini to'xtatadi." },
      { q: "Uncontrolled component da input qiymati odatda nima orqali olinadi?", opts: ["useState", "useRef", "useEffect", "props"], c: 1, exp: "Uncontrolled input qiymatini DOM dan to'g'ridan-to'g'ri useRef bilan olish mumkin." },
      { q: "Klaviatura tugmasi bosilganini bilish uchun qaysi hodisa ishlatiladi?", opts: ["onKeyDown", "onType", "onPressKey", "onKeyboard"], c: 0, exp: "onKeyDown (yoki onKeyUp) klaviatura tugmalari uchun ishlatiladi." },
      { q: "Select (tanlash ro'yxati) da tanlangan qiymat qanday boshqariladi?", opts: ["<option selected>", "<select value={tanlov} onChange={...}>", "<select checked={tanlov}>", "Faqat ref bilan"], c: 1, exp: "React da <select> tegiga value={state} beriladi." },
      { q: "Sichqoncha element ustiga kelganda qaysi hodisa ishlaydi?", opts: ["onHover", "onMouseEnter", "onOver", "onFocus"], c: 1, exp: "React da onMouseEnter (va onMouseLeave) ishlatiladi." },
      { q: "Input qiymati bo'sh yoki null bo'lib qolsa controlled input qanday xato berishi mumkin?", opts: ["Hech qanday", "Uncontrolled dan controlled ga o'tish ogohlantirishi", "Sahifa o'chib ketadi", "Server xatosi"], c: 1, exp: "Boshlang'ich qiymat undefined emas, bo'sh string '' bo'lishi kerak." }
    ]
  },
  {
    id: 5,
    level: "5-daraja • O'rtacha+",
    title: "Shartli renderlash va Ro'yxatlar (map, key)",
    shortDesc: "Ternary (? :), && operatori, array.map() va key atributining ahamiyati.",
    unlockedByDefault: false,
    lesson: {
      summary: "React da ma'lumotga qarab turli UI ko'rsatish (shartli renderlash) va massivlarni ro'yxat sifatida chiqarish eng ko'p ishlatiladigan usullardir.",
      code: `{isLogin ? <Profil /> : <Kirish />}\n{xabarSoni > 0 && <span>{xabarSoni}</span>}\n\n<ul>\n  {mevalar.map((m) => (\n    <li key={m.id}>{m.nomi}</li>\n  ))}\n</ul>`,
      points: [
        "JSX ichida oddiy if/else yozib bo'lmaydi, buning o'rniga ? : (ternary) yoki && ishlatiladi.",
        "&& ishlatganda chap tomonda 0 raqami bo'lsa ekranga 0 chiqib qoladi! Shuning uchun count > 0 && ... yozing.",
        "Ro'yxat chiqarishda .map() ishlatiladi va har bir elementga noyob (unique) key berilishi shart.",
        "Ro'yxat tartibi o'zgarsa yoki o'chirilsa, key sifatida index emas, noyob id ishlating."
      ]
    },
    qa: [
      { q: "Nega JSX ichida to'g'ridan-to'g'ri if (...) yozilmaydi?", a: "Chunki JSX ichidagi {} faqat qiymat qaytaruvchi ifodalar (expressions) ni qabul qiladi, statementlarni emas." },
      { q: "Ro'yxatda key atributi nimaga kerak?", a: "React qaysi element qo'shilgani, o'zgargani yoki o'chirilganini tez aniqlashi uchun." },
      { q: "Qachon key={index} ishlatish xavfli?", a: "Ro'yxatga element qo'shilganda, o'chirilganda yoki saralanganda (sort) xatolik yuzaga kelishi mumkin." },
      { q: "{0 && <Modal />} nimani chiqaradi?", a: "Ekranga '0' raqamini chiqaradi! Shuning uchun boolean shart (count > 0) yozish kerak." }
    ],
    questions: [
      { q: "JSX ichida shartli renderlash uchun eng ko'p nima ishlatiladi?", opts: ["for sikli", "Ternary (? :) va && operatorlari", "switch-case", "while sikli"], c: 1, exp: "Ternary (shart ? A : B) va mantiqiy && JSX ichida to'g'ridan-to'g'ri ishlaydi." },
      { q: "Massiv elementlarini JSX ro'yxatiga aylantirish uchun qaysi metod ishlatiladi?", opts: ["forEach()", "map()", "filter()", "reduce()"], c: 1, exp: "map() yangi JSX elementlari massivini qaytaradi; forEach esa undefined qaytaradi." },
      { q: "Ro'yxatdagi har bir elementga qaysi maxsus atribut berilishi shart?", opts: ["id", "key", "index", "ref"], c: 1, exp: "React ro'yxat elementlarini kuzatish uchun noyob 'key' atributini talab qiladi." },
      { q: "key sifatida eng yaxshi tanlov qaysi?", opts: ["Math.random()", "Ma'lumotning noyob id si (item.id)", "Massiv indeksi", "Hamma elementga bir xil son"], c: 1, exp: "Barqaror va noyob ID eng to'g'ri tanlov; Math.random() har renderda qayta yaratadi." },
      { q: "Komponent hech narsa ko'rsatmasligi uchun nima qaytarishi kerak?", opts: ["undefined", "null", "''", "NaN"], c: 1, exp: "null (yoki false) qaytarilganda React ekranga hech narsa chizmaydi." },
      { q: "const count = 0; {count && <p>Bor</p>} natijasi nima bo'ladi?", opts: ["Hech narsa chiqmaydi", "Ekranda 0 chiqadi", "<p>Bor</p> chiqadi", "Xato beradi"], c: 1, exp: "JS da 0 && ... natijasi 0 bo'ladi va React 0 ni ekranga chiqaradi." },
      { q: "Ro'yxatdan faqat faol foydalanuvchilarni chiqarish uchun qaysi metodlar birga ishlatiladi?", opts: ["sort().join()", "filter().map()", "map().forEach()", "slice().pop()"], c: 1, exp: "Avval filter() bilan saralab, keyin map() bilan JSX ga o'giriladi." },
      { q: "key propini bola komponent ichida props.key deb o'qish mumkinmi?", opts: ["Ha", "Yo'q, key React ning ichki atributi (undefined bo'ladi)", "Faqat raqam bo'lsa", "Ha, this.key bilan"], c: 1, exp: "key komponentga prop sifatida o'tmaydi; kerak bo'lsa alohida id={item.id} bering." },
      { q: "Fragment ichida ro'yxat qaytarganda key qayerga yoziladi?", opts: ["<> tegiga yozib bo'lmaydi, <React.Fragment key={id}> yoziladi", "Ichidagi ikkinchi tegga", "Key kerak emas", "Ota divga"], c: 0, exp: "Qisqa <>...</> sintaksisi key qabul qilmaydi, shuning uchun <Fragment key={id}> ishlatiladi." },
      { q: "Komponent ichida JSX dan tashqarida if/else ishlatsa bo'ladimi?", opts: ["Yo'q", "Ha, return dan oldin if bilan erta return qilish mumkin", "Faqat class komponentda", "Faqat useEffect da"], c: 1, exp: "Return dan oldin oddiy JS if (loading) return <Spinner />; yozish juda qulay." },
      { q: "forEach() ni JSX ichida ishlatsak nima bo'ladi?", opts: ["Ro'yxat chiqadi", "Hech narsa chiqmaydi, chunki forEach undefined qaytaradi", "Xato bermaydi va ishlaydi", "Teskarisi chiqadi"], c: 1, exp: "forEach massiv qaytarmagani uchun JSX da hech narsa chizilmaydi." },
      { q: "key qiymati qayerda noyob bo'lishi kerak?", opts: ["Butun ilova bo'ylab", "O'zining aka-uka (sibling) elementlari orasida", "Butun internetda", "Faqat birinchi elementda"], c: 1, exp: "Key bir xil ro'yxatdagi qo'shni elementlar orasida noyob bo'lishi kifoya." },
      { q: "Bo'sh ro'yxat kelganda foydalanuvchiga xabar ko'rsatish qanday yoziladi?", opts: ["items.length === 0 ? <p>Bo'sh</p> : items.map(...)", "items.empty()", "items == null", "map(null)"], c: 0, exp: "Massiv uzunligini tekshirib, bo'sh bo'lsa xabar chiqarish yaxshi UX amaliyoti." },
      { q: "Qaysi qiymatlar JSX da render QILINMAYDI?", opts: ["true, false, null, undefined", "0 va ''", "NaN", "Faqat null"], c: 0, exp: "Boolean (true/false), null va undefined JSX da ko'rinmaydi." },
      { q: "Ikki o'lchovli ro'yxat (nested map) da key qayerga qo'yiladi?", opts: ["Faqat tashqi map ga", "Ikkala map dagi tashqi elementlarga ham", "Faqat ichki map ga", "Kerak emas"], c: 1, exp: "Har bir map() ichidagi eng tashqi qaytariladigan elementga key berilishi kerak." }
    ]
  },
  {
    id: 6,
    level: "6-daraja • Qiyinroq",
    title: "useEffect hooki va hayot sikli",
    shortDesc: "Yon ta'sirlar (side effects), dependency array [], cleanup funksiyasi.",
    unlockedByDefault: false,
    lesson: {
      summary: "useEffect — komponent render bo'lgandan keyin tashqi tizimlar (API, timer, localStorage, event listener) bilan ishlash uchun hook.",
      code: `useEffect(() => {\n  const timer = setInterval(() => console.log('tick'), 1000);\n  return () => clearInterval(timer); // cleanup\n}, []); // [] = faqat 1 marta mount da`,
      points: [
        "Dependency array berilmasa: har bir renderdan keyin ishlaydi.",
        "Bo'sh massiv [] berilsa: faqat komponent birinchi ochilganda (mount) 1 marta ishlaydi.",
        "[count] berilsa: mount da va har safar count o'zgarganda ishlaydi.",
        "return () => { ... } cleanup funksiyasi komponent yopilganda (unmount) taymer va listenerlarni tozalaydi."
      ]
    },
    qa: [
      { q: "Side effect (yon ta'sir) nima?", a: "Komponent renderidan tashqaridagi ishlar: API dan ma'lumot olish, taymer, DOM ni to'g'ridan-to'g'ri o'zgartirish." },
      { q: "Bo'sh [] dependency array nimani bildiradi?", a: "Effect faqat komponent sahifaga birinchi marta chiqqanda (mount) bir marta ishlaydi." },
      { q: "Cleanup funksiyasi qachon ishlaydi?", a: "Komponent ekrandan o'chirilganda (unmount) yoki keyingi effect ishlashidan oldin." },
      { q: "Nega useEffect ichida async function yozib bo'lmaydi (useEffect(async () => ...))?", a: "Chunki async funksiya Promise qaytaradi, useEffect esa faqat cleanup funksiya yoki undefined kutadi." }
    ],
    questions: [
      { q: "useEffect qachon ishga tushadi?", opts: ["Renderdan oldin", "Komponent ekranga chizilganidan (render) keyin", "Faqat tugma bosilganda", "Faqat xato chiqqanda"], c: 1, exp: "useEffect brauzer ekranni chizib bo'lganidan keyin asinxron ishga tushadi." },
      { q: "useEffect(..., []) dagi bo'sh massiv [] nimani anglatadi?", opts: ["Hech qachon ishlamaydi", "Faqat birinchi render (mount) da 1 marta ishlaydi", "Har soniyada ishlaydi", "Har renderda ishlaydi"], c: 1, exp: "Bog'liqliklar yo'q bo'lsa, faqat mount bosqichida bir marta ishlaydi." },
      { q: "Agar dependency array umuman berilmasa nima bo'ladi?", opts: ["1 marta ishlaydi", "Har bir renderdan keyin qayta ishlaydi", "Xato beradi", "Ishlamaydi"], c: 1, exp: "Ikkinchi argument berilmasa, har safar state/props o'zgarganda ishlaydi." },
      { q: "useEffect ichida setState ni shartsiz chaqirib, dependency array bermasak nima bo'ladi?", opts: ["Hech narsa", "Cheksiz sikl (Infinite loop)", "1 marta ishlaydi", "Tezroq ishlaydi"], c: 1, exp: "setState -> re-render -> useEffect -> setState cheksiz aylanishga olib keladi." },
      { q: "setInterval ni tozalash uchun cleanup qanday qaytariladi?", opts: ["return clearInterval(id)", "return () => clearInterval(id)", "cleanup(id)", "useEffect.clear()"], c: 1, exp: "Cleanup funksiya ko'rinishida () => clearInterval(id) qaytarilishi kerak." },
      { q: "useEffect(() => {...}, [id]) qachon qayta ishlaydi?", opts: ["Har safar", "id o'zgarganda", "Faqat id === 0 bo'lganda", "Hech qachon"], c: 1, exp: "Dependency massividagi istalgan qiymat o'zgarganda effect qayta ishlaydi." },
      { q: "API so'rovini async/await bilan useEffect ichida qanday to'g'ri yozamiz?", opts: ["useEffect(async () => ...)", "Ichida alohida async funksiya ochib chaqiramiz", "await useEffect(...)", "Buning iloji yo'q"], c: 1, exp: "useEffect ichida const load = async () => {...}; load(); tarzida yoziladi." },
      { q: "React 18 StrictMode da development payti useEffect necha marta ishlaydi?", opts: ["1 marta", "2 marta (cleanup ni tekshirish uchun)", "0 marta", "5 marta"], c: 1, exp: "StrictMode potensial xatolarni topish uchun mount->unmount->mount qilib 2 marta tekshiradi." },
      { q: "window.addEventListener qo'shilganda cleanup da nima qilish kerak?", opts: ["Hech narsa", "window.removeEventListener bilan olib tashlash", "Sahifani yopish", "useState ni tozalash"], c: 1, exp: "Xotira sizib chiqishini (memory leak) oldini olish uchun listener o'chiriladi." },
      { q: "Komponent ekrandan ketish bosqichi nima deyiladi?", opts: ["Mount", "Update", "Unmount", "Destroy"], c: 2, exp: "Komponent DOM dan olib tashlanishi Unmount deyiladi." },
      { q: "useLayoutEffect ning useEffect dan asosiy farqi nimada?", opts: ["Farqi yo'q", "useLayoutEffect brauzer ekranni bo'yashidan OLDIN sinxron ishlaydi", "Faqat CSS uchun", "Sekinroq ishlaydi"], c: 1, exp: "DOM o'lchamlarini o'qishda miltillash (flicker) bo'lmasligi uchun useLayoutEffect ishlatiladi." },
      { q: "document.title ni o'zgartirish qaysi hook ichida qilinadi?", opts: ["useState", "useEffect", "useMemo", "useCallback"], c: 1, exp: "Tashqi DOM (document.title) ni o'zgartirish side effect bo'lib, useEffect da bajariladi." },
      { q: "Dependency array ga obyekt qo'yilsa qanday muammo bo'lishi mumkin?", opts: ["Muammo yo'q", "Har renderda yangi obyekt havolasi yaratilib, effect qayta-qayta ishlashi mumkin", "Obyekt o'chib ketadi", "Sintaksis xato"], c: 1, exp: "JS da {} !== {} bo'lgani uchun obyektning aniq primitiv maydonini (user.id) qo'yish yaxshiroq." },
      { q: "Agar foydalanuvchi so'rov tugamasdan sahifadan chiqib ketsa, fetch ni to'xtatish uchun nima ishlatiladi?", opts: ["AbortController", "stopFetch()", "clearTimeout", "window.stop()"], c: 0, exp: "AbortController cleanup ichida controller.abort() orqali eski so'rovni bekor qiladi." },
      { q: "Har bir hisoblagich o'zgarishini localStorage ga saqlash qayerda yoziladi?", opts: ["useEffect ichida [count] dependency bilan", "CSS faylda", "index.html da", "Faqat unmount da"], c: 0, exp: "[count] o'zgarganda useEffect ishga tushib localStorage.setItem qiladi." }
    ]
  },
  {
    id: 7,
    level: "7-daraja • Qiyin",
    title: "useRef, useMemo va useCallback",
    shortDesc: "DOM ga murojaat, re-rendersiz xotira, hisoblashlarni keshlash va optimizatsiya.",
    unlockedByDefault: false,
    lesson: {
      summary: "useRef — DOM elementiga murojaat qilish yoki re-render chaqirmasdan qiymat saqlash uchun. useMemo va useCallback esa og'ir hisoblash va funksiyalarni keshlash (memoization) uchun ishlatiladi.",
      code: `const inputRef = useRef(null);\n// Fokus berish: inputRef.current.focus();\n\nconst jami = useMemo(() => ogirHisob(data), [data]);\nconst bosish = useCallback(() => setS(s => s + 1), []);`,
      points: [
        "useRef qiymati (.current) o'zgarganda komponent QAYTA RENDER BO'LMAYDI.",
        "useMemo og'ir hisoblash natijasini (qiymatni) eslab qoladi.",
        "useCallback funksiyaning o'zini (havolasini) eslab qoladi.",
        "React.memo(Komponent) — props o'zgarmasa bola komponentni qayta render qilmaslik uchun."
      ]
    },
    qa: [
      { q: "useRef va useState ning asosiy farqi?", a: "useRef o'zgarganda re-render bo'lmaydi, useState o'zgarganda re-render bo'ladi." },
      { q: "useMemo va useCallback farqi?", a: "useMemo funksiya NATIJASINI keshlaydi; useCallback esa FUNKSIYANING O'ZINI keshlaydi." },
      { q: "Input ga avtomatik fokus berish uchun nima ishlatiladi?", a: "useRef bilan <input ref={myRef} /> bog'lanib, myRef.current.focus() chaqiriladi." },
      { q: "React.memo nima qiladi?", a: "Komponentning propslari o'zgarmagan bo'lsa, ota komponent render bo'lganda ham uni qayta render qilmaydi." }
    ],
    questions: [
      { q: "useRef qanday obyekt qaytaradi?", opts: ["{ value: ... }", "{ current: ... }", "{ ref: ... }", "{ data: ... }"], c: 1, exp: "useRef bitta 'current' xususiyatiga ega obyekt qaytaradi." },
      { q: "ref.current = 10 qilinganda komponent qayta render bo'ladimi?", opts: ["Ha, darhol", "Yo'q, useRef re-render chaqirmaydi", "Faqat 1 soniyadan keyin", "Xato chiqadi"], c: 1, exp: "useRef qiymatini o'zgartirish komponentni qayta chizmaydi." },
      { q: "Input elementiga fokus (focus) berish uchun qaysi hook kerak?", opts: ["useState", "useRef", "useMemo", "useContext"], c: 1, exp: "DOM tuguniga to'g'ridan-to'g'ri murojaat qilish uchun useRef ishlatiladi." },
      { q: "Og'ir massivni saralash natijasini keshlash uchun qaysi hook ishlatiladi?", opts: ["useCallback", "useMemo", "useRef", "useEffect"], c: 1, exp: "useMemo hisoblangan qiymatni dependency o'zgarmaguncha keshda saqlaydi." },
      { q: "Funksiyani har renderda qayta yaratmaslik uchun nima ishlatiladi?", opts: ["useMemo", "useCallback", "useState", "useReducer"], c: 1, exp: "useCallback funksiyaning xotiradagi bir xil havolasini saqlab turadi." },
      { q: "useCallback(fn, deps) nimaga teng?", opts: ["useMemo(() => fn, deps)", "useEffect(fn, deps)", "useRef(fn)", "useState(fn)"], c: 0, exp: "useCallback(fn, deps) aslida funksiyaning o'zini qaytaruvchi useMemo dir." },
      { q: "Bola komponentni React.memo bilan o'raganda qachon foyda beradi?", opts: ["Hech qachon", "Ota komponent tez-tez render bo'lib, bolaning propslari o'zgarmasa", "Props har doim o'zgarsa", "Faqat CSS o'zgarganda"], c: 1, exp: "React.memo propslarni sayoz (shallow) solishtirib, o'zgarmagan bo'lsa renderni o'tkazib yuboradi." },
      { q: "Oldingi renderdagi state qiymatini saqlab qolish uchun nima qulay?", opts: ["useRef", "useMemo", "useCallback", "localStorage"], c: 0, exp: "useEffect ichida prevRef.current = state qilish orqali oldingi qiymat saqlanadi." },
      { q: "Har bir kichik funksiyani useCallback ga o'rash to'g'rimi?", opts: ["Ha, albatta", "Yo'q, ortiqcha xotira va solishtirish xarajati qo'shadi; faqat kerak joyda ishlatiladi", "React majbur qiladi", "Aks holda ishlamaydi"], c: 1, exp: "Erta optimizatsiya (premature optimization) kodni murakkablashtiradi va ba'zan sekinlashtiradi." },
      { q: "useMemo birinchi argument sifatida nima oladi?", opts: ["Qiymat", "Qiymat qaytaruvchi funksiya () => ...", "Obyekt", "Massiv"], c: 1, exp: "useMemo(() => hisobla(), [deps]) ko'rinishida funksiya oladi." },
      { q: "Video pleyerni play()/pause() qilish uchun React da nima ishlatiladi?", opts: ["useState", "useRef", "useMemo", "props"], c: 1, exp: "HTML <video> elementining DOM metodlariga useRef orqali kiriladi." },
      { q: "forwardRef (yoki React 19 da ref prop) nima uchun kerak?", a: "Ota komponentdan bola komponent ichidagi DOM elementga ref uzatish uchun", opts: ["State uzatish", "Ota komponentdan bola komponent ichidagi DOM elementga ref uzatish", "CSS uzatish", "API chaqirish"], c: 1, exp: "Odatiy komponentlarga berilgan ref ichki DOM elementga yetib borishi uchun forwardRef kerak bo'lgan." },
      { q: "useRef ga boshlang'ich qiymat sifatida funksiya berilsa nima bo'ladi?", opts: ["Darhol chaqiriladi", "Funksiya o'zi current da saqlanadi", "Xato beradi", "null bo'ladi"], c: 1, exp: "useState dan farqli, useRef berilgan qiymatni shundayligicha .current ga qo'yadi." },
      { q: "React.memo qanday solishtirish usulidan foydalanadi?", opts: ["Chuqur (Deep) solishtirish", "Sayoz (Shallow) solishtirish", "Matnli solishtirish", "Solishtirmaydi"], c: 1, exp: "React.memo obyektlarni havolasi bo'yicha (shallow comparison) solishtiradi." },
      { q: "Taymer ID sini (clearTimeout uchun) saqlashda nega useState o'rniga useRef yaxshiroq?", opts: ["Tezroq", "ID o'zgarganda ortiqcha re-render qilmasligi uchun", "useState raqam saqlamaydi", "CSS uchun"], c: 1, exp: "Taymer ID si ekranda ko'rinmaydi, shuning uchun uni o'zgartirganda re-render kerak emas." }
    ]
  },
  {
    id: 8,
    level: "8-daraja • Murakkab",
    title: "Context API (useContext) va useReducer",
    shortDesc: "Prop drilling muammosi, createContext, Provider, useContext va murakkab state.",
    unlockedByDefault: false,
    lesson: {
      summary: "Prop drilling — ma'lumotni o'rtadagi keraksiz komponentlar orqali pastga uzatish muammosi. Context API bu ma'lumotni to'g'ridan-to'g'ri istalgan chuqurlikdagi komponentga beradi.",
      code: `const ThemeContext = createContext('light');\n\n// Ota komponentda:\n<ThemeContext.Provider value={theme}>\n  <App />\n</ThemeContext.Provider>\n\n// Bola komponentda:\nconst theme = useContext(ThemeContext);`,
      points: [
        "createContext() bilan yangi kontekst yaratiladi.",
        "Provider komponenti value prop orqali barcha ichki bolalarga qiymat tarqatadi.",
        "useContext(MyContext) qiymatni o'qib oladi.",
        "Murakkab state mantiqi uchun useState o'rniga useReducer(reducer, initialState) juda qulay."
      ]
    },
    qa: [
      { q: "Prop drilling nima?", a: "Ma'lumotni eng pastki komponentga yetkazish uchun o'rtadagi o'nlab komponentlar orqali prop qilib o'tkazib borish." },
      { q: "Context API qachon ishlatiladi?", a: "Tema (Dark/Light), foydalanuvchi autentifikatsiyasi, til (uz/en) kabi global ma'lumotlar uchun." },
      { q: "useReducer qachon useState dan yaxshiroq?", a: "State bir-biriga bog'liq ko'p maydonlardan iborat bo'lsa va turli actionlar orqali yangilansa." },
      { q: "Provider value o'zgarganda nima bo'ladi?", a: "Shu Context ni useContext bilan o'qiyotgan barcha komponentlar qayta render bo'ladi." }
    ],
    questions: [
      { q: "Context API qaysi muammoni hal qilish uchun yaratilgan?", opts: ["CSS xatolarini", "Prop drilling (uzun zanjir bo'ylab prop uzatish)", "Rasmlarni yuklash", "Routing"], c: 1, exp: "Context ma'lumotni o'rta komponentlarni chetlab o'tib to'g'ridan-to'g'ri uzatadi." },
      { q: "Yangi Context yaratish funksiyasi qaysi?", opts: ["useContext()", "createContext()", "makeContext()", "new Context()"], c: 1, exp: "createContext(defaultValue) yangi Context obyektini yaratadi." },
      { q: "Context qiymatini bolalarga tarqatuvchi komponent qaysi?", opts: ["Consumer", "Provider", "Sender", "Emitter"], c: 1, exp: "<MyContext.Provider value={...}> ichidagi barcha bolalarga qiymat beradi." },
      { q: "Funksional komponentda Context qiymatini o'qish uchun nima ishlatiladi?", opts: ["useContext(MyContext)", "getContext(MyContext)", "readContext()", "MyContext.read()"], c: 0, exp: "useContext hooki joriy Provider qiymatini qaytaradi." },
      { q: "Agar komponent Provider tashqarisida bo'lsa, useContext nimani qaytaradi?", opts: ["Xato beradi", "createContext(defaultValue) ga berilgan standart qiymatni", "null", "0"], c: 1, exp: "Mos Provider topilmasa, createContext dagi boshlang'ich qiymat qaytadi." },
      { q: "useReducer ikkita narsa qaytaradi, ular qaysilar?", opts: ["[state, setState]", "[state, dispatch]", "[data, error]", "[value, ref]"], c: 1, exp: "useReducer [state, dispatch] massivini qaytaradi." },
      { q: "Reducer funksiyasi qanday parametrlarni qabul qiladi?", opts: ["(props, state)", "(state, action)", "(action, dispatch)", "(prev, next)"], c: 1, exp: "Reducer: (state, action) => newState ko'rinishidagi toza (pure) funksiyadir." },
      { q: "dispatch ga uzatiladigan obyektda odatda qaysi maydon bo'ladi?", opts: ["name", "type", "id", "func"], c: 1, exp: "Odatda { type: 'INCREMENT', payload: 5 } ko'rinishida yoziladi." },
      { q: "Context Provider ga value={{ user, login }} berilganda optimizatsiya uchun nima qilish tavsiya etiladi?", opts: ["Hech narsa", "Obyektni useMemo bilan o'rash", "useEffect ishlatish", "CSS qo'shish"], c: 1, exp: "Har renderda yangi obyekt yaratilib barcha iste'molchilarni qayta render qilmasligi uchun useMemo ishlatiladi." },
      { q: "Context API Redux ning to'liq o'rnini bosa oladimi?", opts: ["Kichik/o'rta ilovalarda ha, lekin tez-tez o'zgaradigan katta global holatda Redux/Zustand samaraliroq", "Yo'q, umuman ishlamaydi", "Faqat 1 ta qiymat oladi", "Ha, Redux kerak emas"], c: 0, exp: "Context tez-tez yangilanadigan katta state da ko'p re-renderga sabab bo'lishi mumkin." },
      { q: "Reducer funksiyasi ichida API so'rovi (fetch) qilish mumkinmi?", opts: ["Ha", "Yo'q, reducer toza (pure) va sinxron funksiya bo'lishi shart", "Faqat GET so'rovi", "Faqat async bo'lsa"], c: 1, exp: "Reducer faqat eski state va action dan yangi state hisoblashi kerak, side-effect larsiz." },
      { q: "Bir ilovada nechta Context bo'lishi mumkin?", opts: ["Faqat 1 ta", "Istalgancha (AuthContext, ThemeContext va h.k.)", "Ko'pi bilan 3 ta", "Faqat 2 ta"], c: 1, exp: "Har bir soha (Auth, Theme, Cart) uchun alohida Context ochish yaxshi amaliyot." },
      { q: "Reducer da noma'lum action kelganda nima qaytarish kerak?", opts: ["null", "Joriy state ni o'zini (yoki Error tashlash)", "undefined", "Bo'sh obyekt"], c: 1, exp: "default: return state (yoki throw Error) qilinadi." },
      { q: "Context dan foydalanishni osonlashtirish uchun odatda nima yoziladi?", opts: ["Custom hook (masalan useAuth())", "Global CSS", "Yangi HTML fayl", "Class"], c: 0, exp: "const useAuth = () => useContext(AuthContext) yozish kodni toza saqlaydi." },
      { q: "useContext bilan o'qilgan qiymat o'zgarganda React.memo bilan o'ralgan komponent ham re-render bo'ladimi?", opts: ["Yo'q", "Ha, agar u o'sha Context ni o'qiyotgan bo'lsa", "Faqat props o'zgarsa", "Hech qachon"], c: 1, exp: "React.memo faqat props ni to'sadi; ichida useContext bo'lsa Context o'zgarganda baribir re-render bo'ladi." }
    ]
  },
  {
    id: 9,
    level: "9-daraja • Yuqori daraja",
    title: "Custom Hooks va API bilan ishlash",
    shortDesc: "Shaxsiy hooklar yaratish, fetch bilan GET/POST, loading va error holatlari.",
    unlockedByDefault: false,
    lesson: {
      summary: "Custom Hook — bir nechta komponentda takrorlanadigan mantiqni (masalan, API so'rov, localStorage, oyna o'lchami) qayta ishlatish uchun 'use' bilan boshlanuvchi funksiya.",
      code: `function useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    fetch(url).then(r => r.json()).then(d => {\n      setData(d); setLoading(false);\n    });\n  }, [url]);\n  return { data, loading };\n}`,
      points: [
        "Custom hook nomi albatta 'use' prefiksi bilan boshlanishi shart (masalan: useLocalStorage).",
        "Custom hook ichida boshqa hooklarni (useState, useEffect) chaqirish mumkin.",
        "API dan ma'lumot olishda 3 ta holatni boshqaring: loading, error va data.",
        "Har bir komponentda custom hook chaqirilganda uning o'ziga xos alohida state i bo'ladi."
      ]
    },
    qa: [
      { q: "Custom Hook nomi nega 'use' bilan boshlanishi shart?", a: "React va ESLint hook qoidalarini (Rules of Hooks) avtomatik tekshira olishi uchun." },
      { q: "Ikki komponent bitta useCounter() custom hookini ishlatsa, ularning hisoblagichi umumiy bo'ladimi?", a: "Yo'q! Har bir komponentda alohida mustaqil state yaratiladi (faqat mantiq ulashiladi)." },
      { q: "fetch() da response.ok nimani tekshiradi?", a: "HTTP status kodi 200-299 oralig'ida ekanligini (404 yoki 500 xato emasligini)." },
      { q: "Loading va Error holatlari nega muhim?", a: "Foydalanuvchi ma'lumot kelayotganini yoki xato yuz berganini aniq ko'rishi (yaxshi UX) uchun." }
    ],
    questions: [
      { q: "Custom Hook nomi qaysi so'z bilan boshlanishi shart?", opts: ["get", "custom", "use", "hook"], c: 2, exp: "React qoidasiga ko'ra barcha hooklar 'use' bilan boshlanishi kerak (masalan useFetch)." },
      { q: "Custom Hook ichida useState va useEffect ishlatish mumkinmi?", opts: ["Yo'q", "Ha, aynan shuning uchun yaratiladi", "Faqat bittasini", "Faqat class ichida"], c: 1, exp: "Custom hook boshqa React hooklarini birlashtirib qayta ishlatish imkonini beradi." },
      { q: "Ikki xil komponent bitta useToggle() hookini chaqirsa nima bo'ladi?", opts: ["Ikkalasi bitta state ni bo'lishadi", "Har biri o'zining mustaqil state iga ega bo'ladi", "Xato beradi", "Ikkinchisi ishlamaydi"], c: 1, exp: "Custom hooklar state ni emas, stateful mantiqni (logic) ulashadi." },
      { q: "fetch(url) ning birinchi .then(res => res.json()) bosqichi nima qiladi?", opts: ["HTML qaytaradi", "Javob tanasini JSON obyektga o'giradi (Promise qaytaradi)", "Xatoni o'chiradi", "Sahifani yangilaydi"], c: 1, exp: "Response streamini JSON ga parse qilish uchun res.json() chaqiriladi." },
      { q: "fetch() 404 yoki 500 HTTP xatosida avtomatik catch() ga tushadimi?", opts: ["Ha", "Yo'q, fetch faqat tarmoq uzilganda reject qiladi; res.ok ni tekshirish kerak", "Faqat 500 da", "Faqat POST da"], c: 1, exp: "HTTP xatolarni ushlash uchun if (!res.ok) throw new Error(...) yozish shart." },
      { q: "API so'rovida try / catch / finally dagi finally bloki nima uchun qulay?", opts: ["Xatoni yashirish", "So'rov muvaffaqiyatli yoki xato tugashidan qat'i nazar setLoading(false) qilish uchun", "Qayta urinish", "Token olish"], c: 1, exp: "finally har ikkala holatda ham loading ni o'chirish uchun eng toza joy." },
      { q: "POST so'rovida JSON yuborish uchun fetch parametriga nima qo'shiladi?", opts: ["method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)", "post: data", "send(data)", "type: 'json'"], c: 0, exp: "Method, Content-Type sarlavhasi va JSON.stringify qilingan body beriladi." },
      { q: "Debounce custom hooki (useDebounce) nima uchun kerak?", opts: ["Animatsiya uchun", "Qidiruv inputida har bir harf terilganda emas, foydalanuvchi to'xtaganda API chaqirish uchun", "Xotirani tozalash", "Router uchun"], c: 1, exp: "useDebounce ortiqcha API so'rovlarini kamaytirib unumdorlikni oshiradi." },
      { q: "Custom Hook nima qaytarishi mumkin?", opts: ["Faqat JSX", "Istalgan narsa: qiymat, massiv, obyekt yoki hech narsa", "Faqat obyekt", "Faqat boolean"], c: 1, exp: "Oddiy funksiya kabi kerakli qiymat, massiv [val, toggle] yoki obyekt { data, error } qaytaradi." },
      { q: "Race condition (eski so'rov kechroq kelib yangisini bosib ketishi) ni qanday oldini olamiz?", opts: ["setTimeout", "useEffect cleanup ichida AbortController yoki ignore flag bilan", "useMemo", "Hech qanday"], c: 1, exp: "Cleanup da let ignore = false; ... return () => { ignore = true } yoki AbortController ishlatiladi." },
      { q: "useWindowSize() kabi hook da resize listener qayerda qo'shiladi?", opts: ["useEffect ichida cleanup bilan", "Render tanasida to'g'ridan-to'g'ri", "useMemo ichida", "index.html da"], c: 0, exp: "Listenerlar useEffect da qo'shilib, cleanup da removeEventListener bilan olinadi." },
      { q: "Oddiy yordamchi funksiya (formatDate) ni custom hook qilish kerakmi?", opts: ["Ha", "Yo'q, agar ichida React hooklari ishlatilmasa, u oddiy JS funksiya bo'lib qolaveradi", "Albatta useFormatDate bo'lishi shart", "Aks holda ishlamaydi"], c: 1, exp: "Ichida hook ishlatmaydigan funksiyani 'use' deb nomlash noto'g'ri." },
      { q: "React Query / TanStack Query kabi kutubxonalar nimani osonlashtiradi?", opts: ["CSS yozishni", "API ma'lumotlarini keshlash, qayta urinish va sinxronlashni", "Rasmlarni tahrirlashni", "Routingni"], c: 1, exp: "Server state ni boshqarish, keshlash va background yangilashni avtomatlashtiradi." },
      { q: "Qidiruv natijalari kelgunicha eski ro'yxat o'rnida nima ko'rsatish yaxshi amaliyot?", opts: ["Oq bo'sh ekran", "Skeleton loader yoki Spinner", "404 sahifasi", "Alert oynasi"], c: 1, exp: "Loading indikatori foydalanuvchiga tizim ishlayotganini bildiradi." },
      { q: "localStorage bilan ishlovchi useLocalStorage hookida JSON.parse xato bermasligi uchun nima qilish kerak?", opts: ["try / catch blokiga olish", "Faqat raqam saqlash", "eval() ishlatish", "Hech narsa"], c: 0, exp: "Buzilgan JSON yoki cheklangan xotira holatlarida try/catch ilova qulashini oldini oladi." }
    ]
  },
  {
    id: 10,
    level: "10-daraja • Ekspert daraja",
    title: "Arxitektura, Routing va Best Practices",
    shortDesc: "React Router, Code Splitting (lazy/Suspense), Error Boundaries va toza arxitektura.",
    unlockedByDefault: false,
    lesson: {
      summary: "Katta React ilovalarida sahifalararo o'tish (React Router), kodni bo'laklab yuklash (lazy + Suspense) va xatolarni chiroyli ushlash (Error Boundary) hal qiluvchi ahamiyatga ega.",
      code: `const Admin = lazy(() => import('./Admin'));\n\n<Suspense fallback={<Yuklanmoqda />}>\n  <Routes>\n    <Route path="/admin" element={<Admin />} />\n  </Routes>\n</Suspense>`,
      points: [
        "React Router da sahifa yangilanmasdan o'tish uchun <a> o'rniga <Link to='...'> ishlatiladi.",
        "React.lazy() va <Suspense> katta komponentlarni faqat kerak bo'lganda yuklaydi (Code Splitting).",
        "Lifting State Up — ikki qo'shni komponent bitta ma'lumotni bo'lishsa, state ularning umumiy ota komponentiga ko'tariladi.",
        "Komponentlarni kichik, bitta vazifali (Single Responsibility) qilib yozish test va qo'llab-quvvatlashni osonlashtiradi."
      ]
    },
    qa: [
      { q: "Nega React Router da <a href> o'rniga <Link to> ishlatiladi?", a: "<a href> butun sahifani qayta yuklaydi va state ni yo'qotadi; <Link> esa faqat URL va kerakli komponentni almashtiradi." },
      { q: "Lifting State Up nima?", a: "Bir nechta bola komponentga kerakli state ni ularning eng yaqin umumiy ota komponentiga ko'tarish." },
      { q: "Code Splitting (lazy/Suspense) nimaga foyda beradi?", a: "Ilovaning boshlang'ich yuklanish hajmini kamaytirib, sahifa tezroq ochilishini ta'minlaydi." },
      { q: "Error Boundary nima?", a: "Bola komponentlar daraxtidagi JS xatolarini ushlab, butun ilova oq ekran bo'lib qolishining oldini oluvchi komponent." }
    ],
    questions: [
      { q: "React Router da sahifani reload qilmasdan navigatsiya qilish komponenti qaysi?", opts: ["<a href>", "<Link to>", "<Redirect>", "<NavigateTo>"], c: 1, exp: "<Link to='/about'> SPA tamoyili bo'yicha sahifani yangilamasdan yo'naltiradi." },
      { q: "URL parametrini (masalan /user/:id) olish uchun React Router qaysi hookni beradi?", opts: ["useLocation()", "useParams()", "useNavigate()", "useRoute()"], c: 1, exp: "useParams() dinamik URL segmentlarini obyekt sifatida qaytaradi." },
      { q: "Kod ichidan dasturiy ravishda boshqa sahifaga o'tish (masalan login dan keyin) hooki?", opts: ["useHistory", "useNavigate()", "useLink()", "usePath()"], c: 1, exp: "React Router v6 da const navigate = useNavigate(); navigate('/home') ishlatiladi." },
      { q: "React.lazy() bilan yuklanayotgan komponent kutish vaqtida nima bilan o'ralishi shart?", opts: ["<Fragment>", "<Suspense fallback={...}>", "<StrictMode>", "<ErrorBoundary>"], c: 1, exp: "<Suspense> komponent yuklanib bo'lguncha fallback UI ni ko'rsatib turadi." },
      { q: "Lifting State Up qachon qo'llaniladi?", opts: ["Komponent o'chirilganda", "Ikki aka-uka (sibling) komponent bitta state ni bo'lishishi kerak bo'lganda", "API sekin ishlaganda", "CSS yozishda"], c: 1, exp: "Umumiy state eng yaqin ota komponentga ko'tarilib, pastga props orqali beriladi." },
      { q: "Komponent ichida boshqa komponentni e'lon qilish (function Parent() { function Child() {} }) nega xato?", opts: ["Sintaksis xato", "Har renderda Child yangidan yaratilib, state i yo'qoladi va fokus uziladi", "Ishlamaydi", "Xotira ko'paymaydi"], c: 1, exp: "Komponentlar har doim faylning yuqori darajasida alohida e'lon qilinishi shart." },
      { q: "React da XSS (Cross-Site Scripting) hujumidan boshlang'ich himoya qanday ishlaydi?", opts: ["Hech qanday himoya yo'q", "JSX barcha matnli qiymatlarni avtomatik escape (zararsizlantirish) qiladi", "Faqat HTTPS da", "Cookie o'chiradi"], c: 1, exp: "JSX ichida chiqarilgan stringdagi <script> teglari matn sifatida ko'rsatiladi, bajarilmaydi." },
      { q: "dangerouslySetInnerHTML ni ishlatganda nima qilish shart?", opts: ["Hech narsa", "HTML ni DOMPurify kabi kutubxona bilan tozalash (sanitize)", "Faqat CSS berish", "useRef qo'yish"], c: 1, exp: "Tozalanmagan HTML XSS hujumiga yo'l ochishi mumkin." },
      { q: "React ilovasini production ga tayyorlash (build) nima qiladi?", opts: ["Kodni siqadi (minify), tree-shaking qiladi va dev tekshiruvlarni olib tashlaydi", "Server sotib oladi", "Bazani tozalaydi", "Faqat rasmlarni o'chiradi"], c: 0, exp: "Production build ilovani maksimal darajada kichik va tez qiladi." },
      { q: "Composition (children orqali birlashtirish) meros olish (inheritance) dan nega afzal?", opts: ["React da class yo'q", "Komponentlarni moslashuvchan qiladi va prop drilling ni kamaytiradi", "Tezroq yoziladi", "CSS kamayadi"], c: 1, exp: "React jamoasi komponentlar orasida kod ulashish uchun meros olish o'rniga Composition ni tavsiya qiladi." },
      { q: "Pure Component (toza komponent) nimani anglatadi?", opts: ["CSS siz komponent", "Bir xil props va state da har doim bir xil JSX qaytaradigan, render paytida side-effect qilmaydigan komponent", "Faqat matn qaytaruvchi", "Bo'sh komponent"], c: 1, exp: "Render funksiyasi toza bo'lishi React ning barqaror ishlashi uchun asosiy qoidadir." },
      { q: "useId() hooki React 18 da nima uchun qo'shilgan?", opts: ["Foydalanuvchi ID sini olish", "Label va input bog'lash kabi kirish imkoniyati (accessibility) uchun noyob ID yaratish", "Database ID", "Session ID"], c: 1, exp: "useId() server va mijoz (SSR) da mos keluvchi noyob ID lar generatsiya qiladi." },
      { q: "Katta ro'yxat (masalan 10,000 ta qator) ni qotmasdan chiqarish texnikasi nima deyiladi?", opts: ["Pagination yoki Virtualization (Windowing)", "useMemo", "useRef", "Context"], c: 0, exp: "Virtualization faqat ekranda ko'rinib turgan qatorlarnigina DOM ga chizadi." },
      { q: "Error Boundary hozirgi kunda asosan qaysi turdagi komponentda yoziladi?", opts: ["Funksional komponentda useError bilan", "Class komponentda (componentDidCatch / getDerivedStateFromError)", "useEffect ichida", "index.css da"], c: 1, exp: "Error Boundary uchun hozircha class komponent metodlari (yoki react-error-boundary paketi) ishlatiladi." },
      { q: "React ilovasida state strukturasi bo'yicha eng yaxshi maslahat qaysi?", opts: ["Hamma narsani bitta global obyektga tiqish", "Takroriy (redundant) state saqlamaslik, hisoblanadigan qiymatlarni renderda hisoblash", "Har bir harf uchun Context ochish", "Faqat localStorage ishlatish"], c: 1, exp: "Minimal, takrorlanmas (normalized) state xatolar (sync bugs) ehtimolini keskin kamaytiradi." }
    ]
  }
];

// Special Locked Bonus Tests/Q&A (also 100 ball to unlock!)
const BONUS_PACKS = [
  {
    id: "bonus_interview",
    title: "Suhbat (Interview) Top Savol-Javoblari",
    desc: "Ishga kirish suhbatlarida eng ko'p so'raladigan 8 ta muhim React savol va javobi.",
    cost: 100,
    items: [
      { q: "Virtual DOM va Real DOM farqi nimada?", a: "Real DOM — brauzerdagi haqiqiy tugunlar daraxti, uni o'zgartirish sekin. Virtual DOM — xotiradagi yengil JS nusxa. React avval Virtual DOM da farqni (diffing) topadi va faqat o'zgargan qismni Real DOM ga tatbiq qiladi." },
      { q: "Reconciliation (Muvofiqlashtirish) algoritmi nima?", a: "React ning ikkita Virtual DOM daraxtini solishtirib, minimal o'zgarishlarni aniqlash jarayoni." },
      { q: "Controlled va Uncontrolled komponentlar farqi?", a: "Controlled da forma qiymati React state da turadi (value + onChange). Uncontrolled da esa qiymat DOM ning o'zida turadi va useRef bilan olinadi." },
      { q: "Nega Hooklarni shart (if) yoki sikl (for) ichida chaqirib bo'lmaydi?", a: "React hooklarni chaqirilish tartibi (indeksi) bo'yicha eslab qoladi. Shart ichida tartib buzilsa, state lar aralashib ketadi." },
      { q: "useEffect va useLayoutEffect farqi?", a: "useEffect ekran chizilganidan keyin asinxron ishlaydi. useLayoutEffect esa DOM yangilanganidan so'ng, lekin brauzer ekranni bo'yashidan OLDIN sinxron ishlaydi." },
      { q: "State ni to'g'ridan-to'g'ri mutatsiya qilish (masalan list.push) nega xato?", a: "React obyekt/massiv havolasini solishtiradi. Havola o'zgarmasa React o'zgarishni sezmaydi va re-render qilmaydi." },
      { q: "React Fiber nima?", a: "React 16 dan boshlab joriy qilingan yangi render dvigateli. U render ishini kichik bo'laklarga bo'lib, muhim animatsiya va hodisalarga ustuvorlik beradi." },
      { q: "StrictMode nima uchun kerak?", a: "Faqat development rejimida ishlaydi va eskirgan API lar, tozalanmagan effectlar hamda yon ta'sirlarni aniqlashga yordam beradi." }
    ]
  },
  {
    id: "bonus_tricks",
    title: "Pro Dasturchilar Siri: React Tricks",
    desc: "Kundalik dasturlashda qo'l keladigan 6 ta kuchli usul va xatolardan qochish yo'llari.",
    cost: 100,
    items: [
      { q: "Komponent state ini bir zumda reset qilishning eng oson yo'li?", a: "Komponentga o'zgaruvchan 'key' bering (masalan <Form key={userId} />). Key o'zgarganda React eski komponentni o'chirib, yangisini toza state bilan yaratadi." },
      { q: "Derived state (hosila holat) anti-patterni nima?", a: "Props dan hisoblab olsa bo'ladigan qiymatni (masalan fullName = first + last) alohida useState va useEffect ga solish — bu ortiqcha render va xatolarga olib keladi." },
      { q: "Event handler larda cheksiz re-renderdan qanday qochiladi?", a: "onClick={fn} yoki onClick={() => fn(x)} yozing. Hech qachon onClick={fn()} yozmang." },
      { q: "Katta formaning 10 ta inputi uchun 10 ta useState ochish shartmi?", a: "Yo'q, bitta obyekt state ochib, inputlarga name atributi bering va [e.target.name]: e.target.value bilan hammasini bitta funksiya orqali boshqaring." },
      { q: "useEffect da obyekt dependency bo'lsa nima qilish kerak?", a: "Butun obyekt o'rniga uning aniq primitiv maydonini (user.id) bering yoki obyektni useMemo bilan keshlang." },
      { q: "React ilovasi sekinlashsa birinchi qayerdan tekshiriladi?", a: "React Developer Tools Profiler orqali qaysi komponent ortiqcha va ko'p marta render bo'layotganini aniqlash kerak." }
    ]
  }
];
