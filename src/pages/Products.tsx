import Navigation from '../components/Navigation';
import ScrollReveal from '../components/ScrollReveal';

export default function Products() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pt-6 flex flex-col min-h-screen relative pb-12">
      <Navigation isDark={false} />
      
      <ScrollReveal className="flex flex-col gap-8 flex-grow">
        <div className="flex justify-between items-end border-b border-[#EBE6DC] pb-4">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">
            Наши <span className="italic font-serif text-[#AC7B6E]">продукты</span>
          </h1>
          <p className="text-sm text-[#2A2523]/70 tracking-wide font-medium max-w-xs text-right">
            Натуральные компоненты для вашей кожи
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <ScrollReveal key={i} delay={(i % 4) * 0.1}>
              <div className="flex flex-col gap-3 group cursor-pointer h-full">
                <div className="w-full aspect-[4/5] bg-white rounded-[20px] overflow-hidden shadow-sm">
                  <img 
                    src={`https://images.unsplash.com/photo-${[
                      '1620916566398-39f1143ab7be',
                      '1556228578-0d85b1a4d571',
                      '1599305090598-fe179d501227',
                      '1570172619644-dfd03ed5d881',
                      '1608248543803-ba4f8c70ae0b',
                      '1629198688000-71f23e745b6e',
                      '1552693673-1bf958298935',
                      '1596704017254-8c08db142a5f'
                    ][i % 8]}?q=80&w=400`} 
                    alt={`Product ${i}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide mb-1 text-[#2A2523] group-hover:text-[#AC7B6E] transition-colors">Эко-продукт {i}</h3>
                  <p className="text-xs text-[#2A2523]/70 leading-relaxed font-light">Увлажняющий состав с {['экстрактом алоэ', 'маслом ши', 'витамином Е', 'морской солью'][i % 4]}</p>
                  <div className="mt-2 font-serif text-sm italic text-[#AC7B6E]">{[2400, 3100, 1800, 4500][i % 4]} ₽</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
