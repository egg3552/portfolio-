interface BrandMarkProps {
  inverse?: boolean;
}

export default function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="M.A. Studio">
      <span
        aria-hidden="true"
        className={`inline-flex h-8 items-center border px-2 font-mono text-[0.7rem] font-bold tracking-[0.16em] ${
          inverse ? 'border-paper/50 text-paper-light' : 'border-ink text-ink'
        }`}
      >
        M.A.
      </span>
      <span className="text-base font-semibold tracking-[-0.03em] sm:text-lg">
        Studio<span className={inverse ? 'text-accent-light' : 'text-accent'}>.</span>
      </span>
    </span>
  );
}
