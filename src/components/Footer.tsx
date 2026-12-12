import Logo from "./Logo";

const columns = [
  { title: "What we do", links: ["About us", "Suscription plan", "All our services", "Our tools"] },
  { title: "About us", links: ["About Minimum", "Our Blog", "Linkedin", "Instagram"] },
  { title: "Modulor", links: ["Modulor", "Mendesaltaren", "NoCodeHackers", "Support"] },
  { title: "Legals", links: ["Privacy Policy", "Legal Notice", "Cookies Policy", "Terms & Conditions"] },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-[14px]">
        <div className="grid grid-cols-1 gap-12 pb-14 pt-16 md:grid-cols-[1.3fr_2fr] lg:grid-cols-[530px_1fr] lg:gap-0 lg:pb-[100px] lg:pt-[92px]">
          <a href="#home" aria-label="Flygo home" className="text-[96px] sm:text-[120px] lg:text-[140px]">
            <Logo />
          </a>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-6">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="text-[13px] uppercase tracking-wide text-black/45">{c.title}</h4>
                <ul className="mt-5 flex flex-col gap-[10px]">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[14px] text-black/85 transition hover:text-black hover:underline">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-black/10 py-8 text-[14px] text-black/80 sm:flex-row sm:items-center sm:justify-between lg:py-[42px]">
          <div className="flex gap-10 lg:gap-[64px]">
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Cookie Settings</a>
          </div>
          <p className="text-black/70 sm:text-center">Copyright © Flygo 2024</p>
          <div className="flex gap-10 lg:gap-[56px]">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
