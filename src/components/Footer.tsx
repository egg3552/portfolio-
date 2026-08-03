export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink px-6 pb-[calc(3rem+env(safe-area-inset-bottom))] pt-14 text-paper sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-paper/20 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-paper-light">
              Matthew Alden<span className="text-[#8aa0ff]">.</span>
            </h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-paper/60">
              Founder-led bespoke websites with tailored SEO and full-stack delivery.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="section-label text-paper/45">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/70">
              <li><a href="#delivery" className="transition-colors hover:text-white">Delivery</a></li>
              <li><a href="#projects" className="transition-colors hover:text-white">Projects</a></li>
              <li><a href="#about" className="transition-colors hover:text-white">About</a></li>
              <li><a href="#contact" className="transition-colors hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="section-label text-paper/45">Contact</h3>
            <a
              href="mailto:matthewalden2@gmail.com"
              className="mt-5 inline-block border-b border-paper/40 pb-1 text-sm text-paper/70 transition-colors hover:border-white hover:text-white"
            >
              matthewalden2@gmail.com
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Matthew Alden. All rights reserved.</p>
          <p>Bespoke web development · UK-wide</p>
        </div>
      </div>
    </footer>
  );
}
