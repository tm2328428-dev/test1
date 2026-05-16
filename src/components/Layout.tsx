import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen font-sans text-[#2A2523] bg-[#FCFBF8]">
      {children}
    </div>
  );
}
