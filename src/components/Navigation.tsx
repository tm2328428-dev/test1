import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import React, { useRef, useState } from "react";
import { motion } from "motion/react";

function NavHeader({ isDark }: { isDark: boolean }) {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/products', label: 'Продукты' },
    { path: '/about', label: 'О нас' },
    { path: '/services', label: 'Услуги' },
    { path: '/contact', label: 'Контакты' },
  ];

  const containerClasses = isDark 
    ? "border border-white/20 bg-black/40 backdrop-blur-md" 
    : "border border-[#2A2523] bg-white p-1";

  return (
    <ul
      className={`relative mx-auto flex w-fit rounded-full p-1 ${containerClasses}`}
      onMouseLeave={() => {
        setPosition((pv) => ({ ...pv, opacity: 0 }));
        setHoveredPath(null);
      }}
    >
      {navLinks.map((link) => (
        <Tab 
          key={link.path} 
          setPosition={setPosition} 
          path={link.path}
          isDark={isDark}
          setHoveredPath={setHoveredPath}
          isHovered={hoveredPath === link.path}
        >
          {link.label}
        </Tab>
      ))}

      <Cursor position={position} isDark={isDark} />
    </ul>
  );
}

const Tab = ({
  children,
  setPosition,
  path,
  isDark,
  setHoveredPath,
  isHovered,
}: {
  children: React.ReactNode;
  setPosition: any;
  path: string;
  isDark: boolean;
  setHoveredPath: (p: string | null) => void;
  isHovered: boolean;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  
  let textColor = isDark ? "text-white" : "text-[#2A2523]";
  if (isHovered) {
    textColor = isDark ? "text-[#2A2523]" : "text-white";
  }

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;

        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
        setHoveredPath(path);
      }}
      className="relative z-10 block"
    >
      <Link
        to={path}
        className={`block cursor-pointer px-4 py-2 text-[11px] uppercase transition-colors duration-200 md:px-5 md:text-[13px] tracking-widest font-semibold ${textColor}`}
      >
        {children}
      </Link>
    </li>
  );
};

const Cursor = ({ position, isDark }: { position: any, isDark: boolean }) => {
  return (
    <motion.li
      animate={position}
      className={`absolute z-0 h-[34px] rounded-full flex items-center ${isDark ? 'bg-white' : 'bg-[#2A2523]'} shadow-sm md:h-[38px]`}
      style={{ top: "4px" }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    />
  );
};

export default function Navigation({ isDark = true }: { isDark?: boolean }) {
  const textColor = isDark ? "text-white" : "text-[#2A2523]";
  const borderColor = isDark ? "border-white/30" : "border-[#2A2523]/20";
  const innerBorderColor = isDark ? "border-white/50" : "border-[#2A2523]/40";

  return (
    <nav className={`flex items-center justify-between w-full mb-8 relative z-20 ${textColor}`}>
        {/* Логотип */}
        <Link to="/" className={`w-10 h-10 border ${borderColor} rounded-full flex items-center justify-center relative`}>
            <div className={`absolute w-full h-full border ${innerBorderColor} rounded-full scale-110`}></div>
            <span className={`text-[9px] font-bold tracking-[0.2em] uppercase ${textColor}`} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>COSMETICS</span>
        </Link>
        
        {/* Меню */}
        <div className="hidden md:flex flex-1 justify-center">
            <NavHeader isDark={isDark} />
        </div>

        {/* Кнопки справа */}
        <div className="flex items-center gap-4">
            <button className={`w-8 h-8 rounded-full border ${isDark ? 'border-white/20' : 'border-[#2A2523]/20'} flex items-center justify-center ${isDark ? 'hover:bg-white/10' : 'hover:bg-[#2A2523]/5'} transition`}>
                <Search className={`w-4 h-4 ${textColor}`} />
            </button>
            <Link to="/contact" className="bg-[#AC7B6E] text-white px-6 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-widest shadow-md transition-all duration-300 hover:bg-[#94655B] hover:-translate-y-0.5 hover:shadow-lg active:scale-95 cursor-pointer">
                Связаться
            </Link>
        </div>
    </nav>
  );
}
