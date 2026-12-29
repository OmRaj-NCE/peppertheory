import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82svh] items-center overflow-hidden bg-[#F5F0E8] pt-28 pb-20">
      <div
        className="pointer-events-none absolute -top-16 right-[8%] h-80 w-80 rounded-full bg-[#FF7357]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-[6%] h-72 w-72 rounded-full bg-[#5265F5]/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="pt-container relative z-10 text-center">
        <p className="eyebrow text-[#5265F5]">Error 404 · Page not found</p>
        <h1 className="mt-5 text-hero uppercase text-[#17151D]">
          Wrong{" "}
          <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
            turn.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base sm:text-lg text-[#524E5D] leading-relaxed">
          The page you are looking for doesn&apos;t exist yet or may have moved.
          Head back to the studio homepage to continue exploring Pepper Theory.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="dark" size="lg" showArrow>
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Start a project
          </Button>
        </div>
      </div>
    </section>
  );
}
