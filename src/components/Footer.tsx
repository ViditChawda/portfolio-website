export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full py-8 border-t border-white/5" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-[1600px] mx-auto px-6 sm:px-16 lg:px-32 xl:px-48 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#7B7B7B]">
        <p className="tracking-wide">&copy; {currentYear} Vidit Chawda.</p>
        <div className="flex gap-6 mt-4 sm:mt-0 tracking-widest uppercase text-xs font-medium">
          <a href="https://x.com/ViditChawda723" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
          <a href="https://www.linkedin.com/in/vidit-chawda/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="https://github.com/ViditChawda" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
