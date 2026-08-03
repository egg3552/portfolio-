import BrandMark from './BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="page-gutter bg-ink pb-[calc(3rem+env(safe-area-inset-bottom))] pt-12 text-paper sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-paper/20 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="text-2xl font-semibold tracking-[-0.03em] text-paper-light">
              <BrandMark inverse />
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-paper/60">
              Brochure websites, full web apps, and product-specific SEO — designed and built by a founder-led studio.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="section-label text-paper/60">Quick Links</h3>
            <ul className="mt-3 text-sm text-paper/70">
              <li><a href="#services" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Services</a></li>
              <li><a href="#pricing" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Pricing</a></li>
              <li><a href="#delivery" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Delivery</a></li>
              <li><a href="#projects" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Projects</a></li>
              <li><a href="#about" className="inline-flex min-h-11 items-center transition-colors hover:text-white">About</a></li>
              <li><a href="#contact" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="section-label text-paper/60">Contact</h3>
            <a
              href="mailto:matthewalden2@gmail.com"
              className="mt-3 inline-flex min-h-11 items-center border-b border-paper/40 text-sm text-paper/70 transition-colors hover:border-white hover:text-white"
            >
              matthewalden2@gmail.com
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} M.A. Studio. All rights reserved.</p>
          <p>Websites · Web apps · SEO · UK-wide</p>
        </div>
      </div>
    </footer>
  );
}
