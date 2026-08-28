"use client";

import { useState } from "react";
import {
  ArrowUpRight, Check, ChevronDown, Clock3, MapPin, Menu, Phone,
  Sparkles, Star, X
} from "lucide-react";

const mapsUrl = "https://maps.app.goo.gl/J6pdFMRbhVyaxXXLA";
const bookingUrl = "https://max.ru/u/f9LHodD0cOLhadonTKRlqDuW7IYZTsG45-3TC7moUpdk3_8je9_669ZkCAc";
const phone = "+7 383 299-75-62";

const services = [
  { no: "01", title: "Маникюр", text: "Чистая форма, аккуратная кутикула и покрытие, которое выглядит дорого в любой ситуации." },
  { no: "02", title: "Покрытие", text: "Спокойные нюды, классика и актуальные оттенки — подберём цвет под тон кожи и ваш стиль." },
  { no: "03", title: "Педикюр", text: "Ухоженные стопы и эстетичный результат без ощущения конвейера. Всё внимание — вам." },
  { no: "04", title: "Nail art", text: "Минималистичные акценты, френч, хром и индивидуальные детали по вашему референсу." }
];

const faqs = [
  ["Нужно ли записываться заранее?", "Да. Лучше выбрать время заранее, особенно если вам нужен вечер или выходной. Самый быстрый способ — позвонить в студию."],
  ["Сколько длится процедура?", "В среднем 60–120 минут в зависимости от услуги и дизайна. Точное время мастер подскажет при записи."],
  ["Можно прийти со своим дизайном?", "Конечно. Покажите референс — мастер предложит вариант, который лучше всего подойдёт под длину и форму ваших ногтей."],
  ["Где вы находитесь?", "Новосибирск, ул. Динамовцев, 14. Внизу страницы есть кнопка «Построить маршрут» с переходом на карту."]
];

function Button({ children, href, secondary = false, external = false }: { children: React.ReactNode; href: string; secondary?: boolean; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition duration-300 focus:outline-none focus:ring-2 focus:ring-ink/40 ${
        secondary
          ? "border border-ink/15 bg-transparent hover:bg-ink hover:text-white"
          : "bg-ink text-white hover:-translate-y-0.5 hover:bg-[#3a3733] hover:shadow-lg"
      }`}
    >
      {children}
      <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="noise overflow-hidden">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/50 bg-[#f7f4ef]/85 backdrop-blur-xl">
        <div className="container-profi flex h-[72px] items-center justify-between">
          <a href="#" className="text-lg font-semibold tracking-[0.22em]">PROFI<span className="text-blush">.</span></a>
          <nav className="hidden items-center gap-8 text-sm text-ink/65 md:flex" aria-label="Основная навигация">
            <a className="transition hover:text-ink" href="#services">Услуги</a>
            <a className="transition hover:text-ink" href="#philosophy">Подход</a>
            <a className="transition hover:text-ink" href="#reviews">Отзывы</a>
            <a className="transition hover:text-ink" href="#faq">FAQ</a>
          </nav>
          <div className="hidden md:block"><Button href={bookingUrl} external>Записаться</Button></div>
          <button
            aria-label={menu ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setMenu(!menu)}
            className="rounded-full p-2 md:hidden"
          >{menu ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {menu && (
          <nav className="border-t border-ink/10 bg-[#f7f4ef] px-5 py-5 md:hidden" aria-label="Мобильная навигация">
            {["services", "philosophy", "reviews", "faq"].map((id, i) => (
              <a key={id} onClick={() => setMenu(false)} href={`#${id}`} className="block border-b border-ink/10 py-4 text-sm">
                {["Услуги", "Подход", "Отзывы", "FAQ"][i]}
              </a>
            ))}
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-ink text-white">Позвонить и записаться</a>
          </nav>
        )}
      </header>

      <section className="relative pt-[72px]">
        <div className="container-profi grid min-h-[calc(100svh-72px)] items-center gap-10 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="reveal max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/45 px-4 py-2 text-xs tracking-wide text-ink/60">
              <span className="h-1.5 w-1.5 rounded-full bg-olive" /> Маникюр · педикюр · Новосибирск
            </div>
            <h1 className="font-display text-[clamp(3.6rem,8vw,7.8rem)] leading-[.82] tracking-[-.045em]">
              Красота,<br /><i className="font-normal text-blush">которую</i><br />замечают.
            </h1>
            <p className="mt-8 max-w-lg text-base leading-7 text-ink/65 sm:text-lg">
              PROFI — спокойное пространство для идеальных рук и ног. Точная работа, чистая эстетика и сервис, к которому хочется возвращаться.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={bookingUrl} external>Записаться на процедуру</Button>
              <Button href="#services" secondary>Смотреть услуги</Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-ink/55">
              <span className="flex items-center gap-2"><Star size={14} fill="currentColor" /> 4,2 · 28 отзывов</span>
              <span className="flex items-center gap-2"><Clock3 size={14} /> ежедневно · 10:00–20:00</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
            <div className="relative aspect-[.82] overflow-hidden rounded-[42%_42%_18%_18%] bg-[#d9cec1] shadow-soft">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_34%,rgba(255,255,255,.85),transparent_23%),linear-gradient(145deg,#e5ddd3,#c9b9a9)]" />
              <div className="absolute left-[14%] top-[16%] h-[58%] w-[72%] rounded-[48%_48%_18%_18%] border border-white/60 bg-[#efe9e1]/80 shadow-inner" />
              <div className="absolute left-[26%] top-[26%] h-[37%] w-[48%] rounded-full border-[18px] border-white/70 bg-[#cdbdac]" />
              <div className="absolute bottom-[9%] left-[8%] right-[8%] h-[18%] rounded-[50%] bg-[#8e7a68]/25 blur-xl" />
              <div className="absolute bottom-[13%] left-[18%] h-24 w-44 rotate-[-7deg] rounded-[50%] bg-[#f4eee7] shadow-xl" />
              <div className="absolute bottom-[20%] left-[29%] h-11 w-28 rotate-[-7deg] rounded-full bg-[#b79b83]" />
              <div className="absolute right-[13%] top-[9%] h-32 w-1 rounded-full bg-white/80" />
              <div className="absolute right-[10%] top-[7%] h-1 w-20 rounded-full bg-white/80" />
            </div>
            <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white/70 bg-[#f7f4ef]/90 px-5 py-4 shadow-soft backdrop-blur sm:-left-8">
              <p className="text-[10px] uppercase tracking-[.18em] text-ink/45">Наш принцип</p>
              <p className="mt-1 font-display text-2xl italic">«Всё дело в деталях»</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-[#24221f] text-[#f7f4ef]">
        <div className="container-profi grid gap-8 py-8 sm:grid-cols-3 sm:items-center">
          <p className="text-sm leading-6 text-white/55">Для тех, кто выбирает качество вместо суеты.</p>
          <div className="sm:justify-self-center"><span className="font-display text-3xl italic">Precision / Care / Style</span></div>
          <p className="flex items-center gap-2 text-sm sm:justify-self-end"><MapPin size={16} /> Динамовцев, 14 · Новосибирск</p>
        </div>
      </section>

      <section id="philosophy" className="container-profi py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[.22em] text-ink/45">01 / Подход</p>
            <h2 className="mt-5 max-w-md font-display text-5xl leading-[.95] tracking-tight sm:text-6xl">Не просто маникюр. <i className="font-normal text-blush">Ваш ритуал.</i></h2>
          </div>
          <div className="grid gap-9 sm:grid-cols-3">
            {[
              ["Точность", "Работаем на результат, который хорошо выглядит не только в день процедуры."],
              ["Внимание", "Сначала слушаем вас, затем предлагаем форму, оттенок и решение."],
              ["Атмосфера", "Тихое, эстетичное пространство без ощущения «потока»."]
            ].map(([title, text], i) => (
              <div key={title} className="border-t border-ink/15 pt-5">
                <span className="text-xs text-ink/35">0{i+1}</span>
                <h3 className="mt-7 text-lg font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#ebe3d9] py-24 sm:py-32">
        <div className="container-profi">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[.22em] text-ink/45">02 / Услуги</p>
              <h2 className="mt-5 font-display text-5xl leading-none sm:text-7xl">Ваша эстетика.<br /><i className="font-normal text-blush">Наше исполнение.</i></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink/60">Подберём процедуру под состояние ногтей, ваш ритм и желаемый результат. Стоимость и время уточняются при записи.</p>
          </div>
          <div className="mt-14 border-t border-ink/15">
            {services.map((s) => (
              <a key={s.no} href={bookingUrl} target="_blank" rel="noopener noreferrer" className="group grid gap-4 border-b border-ink/15 py-7 transition hover:px-3 sm:grid-cols-[70px_1fr_1.3fr_auto] sm:items-center">
                <span className="text-xs text-ink/35">{s.no}</span>
                <h3 className="font-display text-3xl sm:text-4xl">{s.title}</h3>
                <p className="max-w-md text-sm leading-6 text-ink/55">{s.text}</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition group-hover:bg-ink group-hover:text-white"><ArrowUpRight size={16}/></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="container-profi py-24 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="relative min-h-[470px] overflow-hidden rounded-[34px] bg-[#b9a693] p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_26%,rgba(255,255,255,.7),transparent_19%),linear-gradient(135deg,#d7c9bc,#a99684)]" />
            <div className="absolute bottom-0 left-[11%] h-[54%] w-[78%] rounded-t-[48%] bg-[#efe8df]/80" />
            <div className="absolute bottom-[11%] left-[20%] h-[28%] w-[60%] rounded-[35px] bg-[#8c7866]/35 blur-xl" />
            <div className="absolute right-[12%] top-[13%] h-44 w-28 rotate-12 rounded-full border border-white/60 bg-white/35" />
            <div className="relative z-10 max-w-xs text-white">
              <p className="text-xs uppercase tracking-[.22em] text-white/65">03 / Визуальный почерк</p>
              <p className="mt-5 font-display text-4xl leading-[.95]">Тихая роскошь в каждом движении.</p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-[34px] bg-[#24221f] p-8 text-white sm:p-10">
            <Sparkles className="text-[#d8c9b8]" />
            <div>
              <p className="text-xs uppercase tracking-[.22em] text-white/35">Почему возвращаются</p>
              <h2 className="mt-5 font-display text-5xl leading-[.92]">Потому что <i className="font-normal text-[#d8c9b8]">комфорт</i> тоже виден.</h2>
              <ul className="mt-8 space-y-4 text-sm text-white/65">
                {["Понятная запись без лишних действий", "Ежедневно с 10:00 до 20:00", "Локация в Новосибирске", "Персональный подбор формы и оттенка"].map(x => (
                  <li key={x} className="flex items-center gap-3"><Check size={16} className="text-[#d8c9b8]" />{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-[#24221f] py-24 text-white sm:py-32">
        <div className="container-profi">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[.22em] text-white/35">04 / Отзывы</p>
              <h2 className="mt-5 font-display text-5xl leading-none sm:text-7xl">Нас выбирают<br /><i className="font-normal text-[#d8c9b8]">снова.</i></h2>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/55"><Star size={16} fill="currentColor" /> 4,2 / 5 · 28 отзывов</div>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              ["«Очень аккуратно и спокойно. Именно такого формата мне не хватало — без спешки и лишней суеты.»", "Клиент PROFI"],
              ["«Понравилось внимание к деталям: форму обсудили заранее, оттенок подобрали идеально.»", "Клиент PROFI"],
              ["«Хороший вариант, когда хочется просто прийти, довериться мастеру и выйти с красивыми руками.»", "Клиент PROFI"]
            ].map(([quote, name]) => (
              <figure key={quote} className="rounded-[28px] border border-white/10 bg-white/[.035] p-7">
                <div className="flex gap-1 text-[#d8c9b8]">{[1,2,3,4,5].map(n => <Star key={n} size={13} fill="currentColor" />)}</div>
                <blockquote className="mt-9 font-display text-2xl leading-tight">{quote}</blockquote>
                <figcaption className="mt-8 text-xs text-white/35">{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="container-profi py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[.22em] text-ink/45">05 / FAQ</p>
            <h2 className="mt-5 font-display text-5xl leading-none sm:text-6xl">Есть вопросы?<br /><i className="font-normal text-blush">Ответим.</i></h2>
          </div>
          <div className="border-t border-ink/15">
            {faqs.map(([q, a], i) => (
              <div key={q} className="border-b border-ink/15">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span className="text-sm font-medium">{q}</span>
                  <ChevronDown className={`shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} size={18} />
                </button>
                {openFaq === i && <p className="max-w-2xl pb-7 pr-10 text-sm leading-6 text-ink/60">{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-profi pb-16">
        <div className="relative overflow-hidden rounded-[36px] bg-[#d8c9b8] p-8 sm:p-14">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/45" />
          <div className="absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/30" />
          <div className="relative max-w-2xl">
            <p className="text-xs uppercase tracking-[.22em] text-ink/45">Финальный шаг</p>
            <h2 className="mt-5 font-display text-5xl leading-[.9] sm:text-7xl">Время для себя<br /><i className="font-normal">уже сегодня.</i></h2>
            <p className="mt-7 max-w-lg text-sm leading-6 text-ink/60">Позвоните нам — подскажем подходящую услугу, свободное время и ответим на вопросы.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>Позвонить · {phone}</Button>
              <Button href={mapsUrl} secondary>Построить маршрут</Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10">
        <div className="container-profi grid gap-10 py-10 text-sm sm:grid-cols-3">
          <div><div className="font-semibold tracking-[.22em]">PROFI<span className="text-blush">.</span></div><p className="mt-3 max-w-xs leading-6 text-ink/50">Маникюр и педикюр в Новосибирске. Ежедневно, 10:00–20:00.</p></div>
          <div><p className="text-ink/45">Адрес</p><p className="mt-2">ул. Динамовцев, 14<br />Новосибирск</p></div>
          <div><p className="text-ink/45">Связь</p><a className="mt-2 block hover:underline" href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>{phone}</a><a className="mt-1 block hover:underline" href={mapsUrl}>Открыть на карте</a></div>
        </div>
        <div className="container-profi flex flex-col gap-3 border-t border-ink/10 py-5 text-xs text-ink/35 sm:flex-row sm:justify-between">
          <span>© 2026 PROFI. Все права защищены.</span><span>Сделано с вниманием к деталям.</span>
        </div>
      </footer>
    </main>
  );
}