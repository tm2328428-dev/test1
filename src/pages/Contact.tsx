import Navigation from '../components/Navigation';
import ScrollReveal from '../components/ScrollReveal';

export default function Contact() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pt-6 flex flex-col min-h-screen relative pb-12">
      <Navigation isDark={false} />
      
      <div className="flex flex-col md:flex-row gap-12 flex-grow">
        <ScrollReveal className="w-full md:w-1/2 flex flex-col gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              Свяжитесь с <span className="italic font-serif text-[#AC7B6E]">нами</span>
            </h1>
            <p className="text-[#2A2523]/80 text-sm leading-relaxed font-light">
              Оставьте сообщение, и наш специалист свяжется с вами в ближайшее время для консультации или записи.
            </p>
          </div>
          
          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold tracking-wide text-[#2A2523]/70">Ваше имя</label>
              <input type="text" className="border-b border-[#EBE6DC] py-2 focus:outline-none focus:border-[#AC7B6E] transition bg-transparent text-sm" placeholder="Иван Иванов" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold tracking-wide text-[#2A2523]/70">Email</label>
              <input type="email" className="border-b border-[#EBE6DC] py-2 focus:outline-none focus:border-[#AC7B6E] transition bg-transparent text-sm" placeholder="example@mail.ru" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold tracking-wide text-[#2A2523]/70">Сообщение</label>
              <textarea className="border-b border-[#EBE6DC] py-2 focus:outline-none focus:border-[#AC7B6E] transition text-sm resize-none h-24 bg-transparent" placeholder="Напишите ваш вопрос..."></textarea>
            </div>
            <button type="button" className="bg-[#AC7B6E] text-white py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#94655B] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 mt-2 cursor-pointer shadow-md">
              Отправить сообщение
            </button>
          </form>
        </ScrollReveal>
        
        <ScrollReveal className="w-full md:w-1/2 bg-[#5C7461] rounded-[32px] p-10 text-white flex flex-col justify-between relative overflow-hidden" delay={0.2}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#AC7B6E] blur-[100px] rounded-full opacity-40 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col gap-10">
            <div>
              <h3 className="text-xl font-serif italic mb-2">Контактная информация</h3>
              <p className="text-sm text-white/80 font-light max-w-[200px]">Готовы ответить на любые ваши вопросы и выслушать предложения.</p>
            </div>
            
            <div className="flex flex-col gap-6">
              <div>
                <div className="text-xs font-semibold tracking-wide text-white/60 mb-1">Адрес</div>
                <div className="text-sm">ул. Ленина, 12, Москва, Россия</div>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wide text-white/60 mb-1">Телефон</div>
                <div className="text-sm">+7 (999) 123-45-67</div>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wide text-white/60 mb-1">Email</div>
                <div className="text-sm">hello@auroraeco.ru</div>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 mt-12 pt-6 border-t border-white/20 flex gap-6 text-xs tracking-wide font-medium">
            <a href="#" className="hover:text-white/80 transition-all duration-300 hover:-translate-y-0.5">Instagram</a>
            <a href="#" className="hover:text-white/80 transition-all duration-300 hover:-translate-y-0.5">VKontakte</a>
            <a href="#" className="hover:text-white/80 transition-all duration-300 hover:-translate-y-0.5">Telegram</a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
