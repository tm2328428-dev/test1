import { ArrowRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  return (
    <div className="bg-[#FCFBF8]">
      {/* HERO СЕКЦИЯ - Edge-to-Edge */}
      <div className="relative w-full h-[100dvh] min-h-[600px] flex flex-col pt-6 md:px-12 px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-[#2A2523]">
            <img 
              src="/grok-7acee1df-a926-491b-a555-7d5cf1a98e5c.jpg" 
              className="w-full h-full object-cover opacity-70" 
              alt="Hero Background"
            />
            {/* Градиент для лучшей читаемости текста */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
        </div>

        {/* Навигация */}
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <Navigation isDark={true} />
        </div>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col justify-center relative z-10 text-white w-full max-w-7xl mx-auto pb-10">
            <div className="flex flex-col justify-center w-full lg:w-2/3">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight mb-8">
                    Студия<br />
                    <span className="italic font-serif text-[#EBE6DC]">перманентного макияжа</span><br />
                    и лазерной эпиляции
                </h1>

                <div className="flex flex-wrap items-center gap-4 mb-12">
                    <a href="#" className="bg-[#AC7B6E] text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#94655B] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 text-center shadow-lg whitespace-nowrap">
                        Онлайн-запись
                    </a>
                    <a href="#" className="border border-white/50 text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 text-center backdrop-blur-sm whitespace-nowrap">
                        Примеры работ
                    </a>
                </div>

                <div className="flex items-center gap-4 border-t border-white/20 pt-8 max-w-md">
                    <div className="flex -space-x-3 shrink-0">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2A2523] relative z-30">
                         <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=150" alt="Client 1" className="w-full h-full object-cover" />
                      </div>
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2A2523] relative z-20">
                         <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150" alt="Client 2" className="w-full h-full object-cover" />
                      </div>
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2A2523] relative z-10">
                         <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150" alt="Client 3" className="w-full h-full object-cover" />
                      </div>
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2A2523] relative z-0 flex items-center justify-center bg-[#AC7B6E] text-white text-[10px] font-bold">
                         6k+
                      </div>
                    </div>
                    <p className="text-xs font-light text-white/80 leading-relaxed">
                      Работаем только с лицензированными методиками, безопасными пигментами и высокими стандартами сервиса.
                    </p>
                </div>
            </div>

            {/* Карточки будут позиционироваться снизу справа на десктопе */}
            <div className="hidden lg:flex absolute bottom-8 right-0 gap-4">
               {/* Плавающая карточка 1 */}
               <div className="bg-white/10 backdrop-blur-md p-3 rounded-[24px] shadow-lg flex gap-3 w-[240px] items-center border border-white/20">
                    <div className="flex flex-col gap-1 pl-2">
                       <span className="text-[10px] bg-[#AC7B6E] text-white rounded-full px-2 py-0.5 w-fit font-bold uppercase tracking-wider">в подарок</span>
                       <p className="text-[11px] font-semibold text-white leading-tight mt-1 uppercase">Лазерная эпиляция подмышек</p>
                       <span className="text-[8px] text-white/70 uppercase">при записи на комплекс</span>
                    </div>
                    <div className="w-16 h-16 shrink-0 rounded-[16px] overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=200" className="w-full h-full object-cover" alt="Лазер" />
                    </div>
                </div>

                {/* Плавающая карточка 2 */}
                <div className="bg-white/10 backdrop-blur-md p-3 rounded-[24px] shadow-xl flex gap-3 w-[240px] items-center border border-white/20">
                    <div className="flex flex-col gap-1.5 pl-2">
                       <p className="text-[10px] font-semibold leading-tight text-white uppercase tracking-wide">При записи<br/>на камуфляж витилиго<br/>от 2х часов</p>
                       <div className="text-[10px] font-bold text-[#EBE6DC]">1 час в подарок</div>
                       <div className="text-2xl font-serif text-white font-bold leading-none mt-1">1+1=3</div>
                    </div>
                    <div className="w-16 h-24 shrink-0 rounded-[16px] overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1588513731339-65df96fc5117?q=80&w=200" className="w-full h-full object-cover" alt="Камуфляж" />
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full overflow-hidden">
      {/* УСЛУГИ */}
      <ScrollReveal className="flex flex-col mt-16 px-2">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-[#EBE6DC] pb-4">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight max-w-lg">
                Мы помогаем нашим клиентам быть <span className="italic font-serif text-[#AC7B6E]">ещё увереннее</span>
              </h2>
              <span className="text-sm font-medium tracking-wide text-[#2A2523]/50 uppercase">[услуги]</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=400" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Брови" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Брови</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
              <div className="group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=400" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Губы" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Губы</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
              <div className="col-span-2 group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Удаление перманента" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Удаление перманента</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
              
              <div className="col-span-2 group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Лазерная эпиляция" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Лазерная эпиляция</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
              <div className="group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=400" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Витилиго" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Камуфляж шрамов</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
              <div className="group relative h-48 rounded-[20px] overflow-hidden cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1563804449835-430c920fbb72?q=80&w=400" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Ареола" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-medium">Трихопигментация</h3>
                  <button className="absolute bottom-4 right-4 w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition">
                    <ArrowRight className="w-3 h-3" />
                  </button>
              </div>
          </div>
      </ScrollReveal>

      {/* ПОРТФОЛИО */}
      <ScrollReveal className="flex flex-col mt-20 px-2" delay={0.1}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-[#EBE6DC] pb-4">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight max-w-lg">
                Почему более 5 000 женщин <br/><span className="italic font-serif text-[#AC7B6E]">доверяют нам снова</span>
              </h2>
              <span className="text-sm font-medium tracking-wide text-[#2A2523]/50 uppercase">[наши работы]</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               "1620916566398-39f1143ab7be",
               "1556228578-0d85b1a4d571",
               "1599305090598-fe179d501227",
               "1570172619644-dfd03ed5d881"
             ].map((img, i) => (
                <div key={i} className="aspect-square rounded-[20px] overflow-hidden cursor-pointer group">
                   <img src={`https://images.unsplash.com/photo-${img}?q=80&w=400`} alt="Портфолио" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
             ))}
          </div>
      </ScrollReveal>

      {/* ПРЕИМУЩЕСТВА */}
      <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 mb-8 px-4 border-t border-[#EBE6DC] pt-12" delay={0.1}>
          <div className="flex flex-col gap-3 items-center text-center">
              <div className="w-20 h-20 rounded-[16px] bg-[#EAE6DB] overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=200" className="w-full h-full object-cover" alt="Опыт" />
              </div>
              <h4 className="text-sm font-semibold uppercase tracking-wide">Опыт более 17 лет</h4>
              <p className="text-xs font-light text-[#2A2523]/70 leading-relaxed max-w-[250px]">
                  Все наши мастера проходят сертификацию и регулярно повышают квалификацию, чтобы создать идеальный результат.
              </p>
          </div>
          <div className="flex flex-col gap-3 items-center text-center">
              <div className="w-20 h-20 rounded-[16px] bg-[#EAE6DB] overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1629814696209-4f4faf2ab874?q=80&w=200" className="w-full h-full object-cover" alt="Подход" />
              </div>
              <h4 className="text-sm font-semibold uppercase tracking-wide">Индивидуальный подход</h4>
              <p className="text-xs font-light text-[#2A2523]/70 leading-relaxed max-w-[250px]">
                  Каждому клиенту подбираем решение, учитывая особенности кожи, форму лица и пожелания.
              </p>
          </div>
          <div className="flex flex-col gap-3 items-center text-center">
              <div className="w-20 h-20 rounded-[16px] bg-[#EAE6DB] overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=200" className="w-full h-full object-cover" alt="Материалы" />
              </div>
              <h4 className="text-sm font-semibold uppercase tracking-wide">Качество материалов</h4>
              <p className="text-xs font-light text-[#2A2523]/70 leading-relaxed max-w-[250px]">
                  В работе мы используем только проверенные пигменты, которые не меняют цвет и оборудование мировых брендов.
              </p>
          </div>
      </ScrollReveal>

      {/* О НАС */}
      <ScrollReveal className="flex flex-col mt-28 px-4 md:px-2" delay={0.1}>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
             <div className="md:w-1/3">
                 <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
                    О нас
                 </h2>
                 <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed mb-8">
                    Мы создали уютное пространство, где каждая деталь продумана для вашего комфорта. Наша миссия — подчеркнуть вашу природную красоту, сохранив индивидуальность и гармонию. 
                 </p>
                 <button className="border border-[#AC7B6E] text-[#AC7B6E] px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#AC7B6E]/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 whitespace-nowrap">
                    Узнать больше
                 </button>
             </div>
             <div className="md:w-2/3 w-full">
                 <div className="w-full h-[400px] md:h-[500px] rounded-[32px] overflow-hidden bg-[#EAE6DB] relative">
                    <img src="https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=1200" className="w-full h-full object-cover" alt="О нашей студии" />
                    <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-6 py-4 rounded-[20px] shadow-lg">
                        <div className="flex items-center gap-4">
                           <div className="text-3xl font-serif text-[#AC7B6E]">17+</div>
                           <div className="text-xs uppercase tracking-wider font-semibold text-[#2A2523] leading-tight">лет<br/>опыта</div>
                        </div>
                    </div>
                 </div>
             </div>
          </div>
      </ScrollReveal>

      {/* КОМАНДА */}
      <ScrollReveal className="flex flex-col mt-24 px-2" delay={0.1}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-[#EBE6DC] pb-4">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight max-w-lg">
                Познакомьтесь с нашими <br/><span className="italic font-serif text-[#AC7B6E]">ведущими мастерами</span>
              </h2>
              <span className="text-sm font-medium tracking-wide text-[#2A2523]/50 uppercase">[команда]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="group flex flex-col gap-4 cursor-pointer">
                  <div className="w-full aspect-[3/4] rounded-[24px] overflow-hidden bg-zinc-100">
                      <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Анна Смирнова"/>
                  </div>
                  <div className="px-1">
                     <h3 className="text-lg font-serif font-semibold text-[#2A2523]">Анна Смирнова</h3>
                     <p className="text-xs uppercase tracking-widest text-[#AC7B6E] font-medium mt-1 mb-3">Топ-мастер, основатель</p>
                     <p className="text-sm font-light text-[#2A2523]/70 leading-relaxed line-clamp-3">Опыт более 8 лет. Разработала авторскую технику «воздушного напыления». Тысячи довольных клиенток и идеальных заживших работ.</p>
                  </div>
              </div>
              <div className="group flex flex-col gap-4 cursor-pointer">
                  <div className="w-full aspect-[3/4] rounded-[24px] overflow-hidden bg-zinc-100">
                      <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Елена Орлова"/>
                  </div>
                  <div className="px-1">
                     <h3 className="text-lg font-serif font-semibold text-[#2A2523]">Елена Орлова</h3>
                     <p className="text-xs uppercase tracking-widest text-[#AC7B6E] font-medium mt-1 mb-3">Мастер-преподаватель</p>
                     <p className="text-sm font-light text-[#2A2523]/70 leading-relaxed line-clamp-3">5 лет в профессии. Специализируется на акварельных губах и перекрытии старого, неудачного татуажа любой сложности.</p>
                  </div>
              </div>
              <div className="group flex flex-col gap-4 cursor-pointer">
                  <div className="w-full aspect-[3/4] rounded-[24px] overflow-hidden bg-zinc-100">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Мария Волкова"/>
                  </div>
                  <div className="px-1">
                     <h3 className="text-lg font-serif font-semibold text-[#2A2523]">Мария Волкова</h3>
                     <p className="text-xs uppercase tracking-widest text-[#AC7B6E] font-medium mt-1 mb-3">Мастер перманента</p>
                     <p className="text-sm font-light text-[#2A2523]/70 leading-relaxed line-clamp-3">Визажист-эстетист с тонким вкусом. Идеально подбирает форму бровей по анатомии вашего лица, создавая гармоничный образ.</p>
                  </div>
              </div>
          </div>
      </ScrollReveal>

      {/* ОТЗЫВЫ */}
      <ScrollReveal className="flex flex-col mt-28 px-2" delay={0.1}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-[#EBE6DC] pb-4">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight max-w-lg">
                Что говорят <br/><span className="italic font-serif text-[#AC7B6E]">наши клиенты</span>
              </h2>
              <span className="text-sm font-medium tracking-wide text-[#2A2523]/50 uppercase">[отзывы]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#EAE6DB] rounded-[24px] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition">
                  <div>
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex text-[#AC7B6E] text-sm">★★★★★</div>
                         <span className="text-4xl text-[#2A2523]/20 font-serif leading-none h-4">"</span>
                      </div>
                      <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed mb-8">
                          Делала пудровые брови у Анны. Очень боялась, что будет выглядеть неестественно, но результат превзошел все ожидания! Форма идеальная, цвет подобран точка в точку. Подруги даже не поняли, что это татуаж.
                      </p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-[#FCFBF8] flex items-center justify-center text-xs font-semibold text-[#AC7B6E]">Е</div>
                     <div>
                        <p className="text-sm font-semibold text-[#2A2523]">Екатерина М.</p>
                        <p className="text-[10px] uppercase tracking-wider text-[#2A2523]/50 mt-0.5">Услуга: Пудровые брови</p>
                     </div>
                  </div>
              </div>
              <div className="bg-[#EAE6DB] rounded-[24px] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition">
                  <div>
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex text-[#AC7B6E] text-sm">★★★★★</div>
                         <span className="text-4xl text-[#2A2523]/20 font-serif leading-none h-4">"</span>
                      </div>
                      <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed mb-8">
                          Долго решалась на акварельные губы. У Елены просто легкая рука! Зажило очень быстро, никакой сильной корки не было. Теперь по утрам можно вообще не краситься, губы выглядят сочно и натурально.
                      </p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-[#FCFBF8] flex items-center justify-center text-xs font-semibold text-[#AC7B6E]">А</div>
                     <div>
                        <p className="text-sm font-semibold text-[#2A2523]">Алина С.</p>
                        <p className="text-[10px] uppercase tracking-wider text-[#2A2523]/50 mt-0.5">Услуга: Акварельные губы</p>
                     </div>
                  </div>
              </div>
              <div className="bg-[#EAE6DB] rounded-[24px] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition">
                  <div>
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex text-[#AC7B6E] text-sm">★★★★★</div>
                         <span className="text-4xl text-[#2A2523]/20 font-serif leading-none h-4">"</span>
                      </div>
                      <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed mb-8">
                          Удаляла старый татуаж лазером, так как остался неприятный серый оттенок. Девочки в студии всё подробно объяснили, процедура прошла комфортно. После 3 сеансов кожа чистая, готовимся к новым бровям!
                      </p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-[#FCFBF8] flex items-center justify-center text-xs font-semibold text-[#AC7B6E]">О</div>
                     <div>
                        <p className="text-sm font-semibold text-[#2A2523]">Ольга В.</p>
                        <p className="text-[10px] uppercase tracking-wider text-[#2A2523]/50 mt-0.5">Услуга: Удаление лазером</p>
                     </div>
                  </div>
              </div>
          </div>
      </ScrollReveal>

      {/* FAQ */}
      <ScrollReveal className="flex flex-col mt-28 px-2" delay={0.1}>
           <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-[#EBE6DC] pb-4">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight max-w-lg">
                Частые <span className="italic font-serif text-[#AC7B6E]">вопросы</span>
              </h2>
              <span className="text-sm font-medium tracking-wide text-[#2A2523]/50 uppercase">[faq]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[#EBE6DC] rounded-[24px] p-8 bg-white hover:border-[#AC7B6E]/30 transition shadow-sm">
                  <h3 className="text-base font-semibold mb-3 text-[#2A2523]">Это больно?</h3>
                  <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed">Мы используем качественную двухэтапную аппликационную анестезию (крем и гель). Большинство клиентов чувствуют лишь легкое покалывание или небольшую вибрацию аппарата. Многие настолько расслабляются, что засыпают во время процедуры.</p>
              </div>
              <div className="border border-[#EBE6DC] rounded-[24px] p-8 bg-white hover:border-[#AC7B6E]/30 transition shadow-sm">
                  <h3 className="text-base font-semibold mb-3 text-[#2A2523]">Сколько держится результат?</h3>
                  <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed">В среднем современный перманентный макияж сохраняет красивый насыщенный цвет от 1,5 до 2,5 лет. Точный срок зависит от вашего типа кожи (на жирной сходит быстрее), возраста, образа жизни и соблюдения пост-ухода.</p>
              </div>
              <div className="border border-[#EBE6DC] rounded-[24px] p-8 bg-white hover:border-[#AC7B6E]/30 transition shadow-sm">
                  <h3 className="text-base font-semibold mb-3 text-[#2A2523]">Как выглядит период заживления?</h3>
                  <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed">В первые 3-5 дней цвет будет на 30-40% ярче итогового, может присутствовать легкий отек. Затем начнется незначительное шелушение, которое проходит само. Полностью пигмент стабилизируется и проявляется через 28-30 дней.</p>
              </div>
              <div className="border border-[#EBE6DC] rounded-[24px] p-8 bg-white hover:border-[#AC7B6E]/30 transition shadow-sm">
                  <h3 className="text-base font-semibold mb-3 text-[#2A2523]">Нужна ли коррекция?</h3>
                  <p className="text-sm font-light text-[#2A2523]/80 leading-relaxed">Да, коррекция через 1-1,5 месяца после первой процедуры обязательна, это второй завершающий этап. На ней мастер добавляет насыщенности, доводит форму до идеала и значительно продлевает срок носки пигмента.</p>
              </div>
          </div>
      </ScrollReveal>

      {/* FINAL CTA */}
      <ScrollReveal className="mt-28 mb-4 bg-[#8A9A86] rounded-[32px] p-10 md:p-16 flex flex-col items-center text-center text-white overflow-hidden relative shadow-lg" delay={0.1}>
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#5C7461]/40 blur-[80px] rounded-full"></div>
          
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6 relative z-10 leading-tight">
              Доверьте свою красоту <br className="hidden md:block"/>
              <span className="font-serif italic font-medium text-white/90">профессионалам</span>
          </h2>
          <p className="text-white/90 max-w-lg text-sm font-light leading-relaxed mb-10 relative z-10">
              Запишитесь на бесплатную консультацию и примерку формы. Мы ответим на все вопросы, прорисуем эскиз и развеем любые ваши сомнения перед процедурой.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto">
              <button className="bg-white text-[#5C7461] px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#FCFBF8] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 shadow-md w-full sm:w-auto cursor-pointer">
                  Записаться онлайн
              </button>
              <a href="https://wa.me/221568813" target="_blank" rel="noopener noreferrer" className="border border-white/40 text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 w-full sm:w-auto cursor-pointer backdrop-blur-sm inline-block text-center">
                  Вопрос в WhatsApp
              </a>
          </div>
      </ScrollReveal>
      </div>
    </div>
  );
}
