import Navigation from '../components/Navigation';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pt-6 flex flex-col h-screen relative">
      <Navigation isDark={false} />
      
      <div className="flex flex-col md:flex-row gap-12 flex-grow pb-12">
        <ScrollReveal className="w-full md:w-1/2 flex flex-col justify-center gap-6">
          <span className="text-xs text-[#AC7B6E] font-medium tracking-wide">История бренда</span>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
            Природа как важнейший <span className="italic font-serif text-[#AC7B6E]">элемент</span> красоты
          </h1>
          <p className="text-[#2A2523]/80 text-sm leading-relaxed font-light">
            Мы верим, что настоящая красота рождается в гармонии с природой. Наш бренд был создан с целью объединить древние рецепты ухода за кожей с современными научными достижениями, чтобы предложить вам продукты высочайшего качества.
          </p>
          <p className="text-[#2A2523]/80 text-sm leading-relaxed font-light">
            Каждый ингредиент тщательно отбирается и тестируется на соответствие нашим строгим эко-стандартам. Мы заботимся не только о вашей коже, но и об окружающей среде.
          </p>
          <div className="flex gap-8 mt-4 border-t border-[#EBE6DC] pt-6">
            <div>
              <div className="text-3xl font-serif text-[#5C7461]">10+</div>
              <div className="text-xs font-semibold tracking-wide text-[#2A2523]/60 mt-1">Лет на рынке</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-[#5C7461]">100%</div>
              <div className="text-xs font-semibold tracking-wide text-[#2A2523]/60 mt-1">Органика</div>
            </div>
          </div>
        </ScrollReveal>
        
        <ScrollReveal className="w-full md:w-1/2 rounded-[32px] overflow-hidden" delay={0.2}>
          <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800" alt="About Us" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        </ScrollReveal>
      </div>
    </div>
  );
}
