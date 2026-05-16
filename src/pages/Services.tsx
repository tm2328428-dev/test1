import Navigation from '../components/Navigation';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Services() {
  const services = [
    { title: "Косметология", desc: "Комплексные процедуры для оздоровления кожи лица и шеи.", img: "1570172619644-dfd03ed5d881" },
    { title: "Уходовые программы", desc: "Уникальные программы питания и увлажнения с использованием эко-материалов.", img: "1552693673-1bf958298935" },
    { title: "Массаж лица", desc: "Скульптурирующий и расслабляющий массаж для тонуса мышц.", img: "1608248543803-ba4f8c70ae0b" },
    { title: "Эко-пилинг", desc: "Бережное очищение на основе фруктовых кислот.", img: "1515377905703-c4788e51af15" },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pt-6 flex flex-col min-h-screen relative pb-12">
      <Navigation isDark={false} />
      
      <ScrollReveal className="flex flex-col gap-8 flex-grow">
        <div className="flex justify-between items-end border-b border-[#EBE6DC] pb-4">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">
            Наши <span className="italic font-serif text-[#AC7B6E]">услуги</span>
          </h1>
          <p className="text-sm text-[#2A2523]/70 tracking-wide font-medium max-w-xs text-right">
            Процедуры для вашей красоты
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 0.1} className="h-full">
              <div className="bg-white rounded-[24px] p-6 flex items-center justify-between group hover:bg-[#8A9A86] hover:text-white transition duration-500 shadow-sm border border-[#EBE6DC] hover:border-transparent h-full cursor-pointer">
                <div className="flex flex-col gap-2 max-w-[60%]">
                  <span className="text-xs text-[#2A2523]/50 group-hover:text-white/80 font-medium tracking-wide transition-colors">0{i + 1} Процедура</span>
                  <h3 className="text-xl font-semibold leading-tight text-[#2A2523] group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-xs text-[#2A2523]/70 group-hover:text-white/90 leading-relaxed font-light mt-2 transition-colors">
                    {service.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold tracking-widest uppercase cursor-pointer text-[#AC7B6E] group-hover:text-white transition-colors">
                    Подробнее <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-[#F4F1EA] group-hover:border-[#5C7461] transition duration-500 shadow-md">
                  <img src={`https://images.unsplash.com/photo-${service.img}?q=80&w=400`} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
