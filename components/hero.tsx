export default function Hero() {
  return (
    <section className="w-full py-16 sm:py-20 md:py-24 lg:py-32 relative bg-cover bg-center" style={{backgroundImage: 'url(/images/image.jpeg)'}}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container max-w-screen-2xl relative z-10 px-4 sm:px-6">
        <div className="space-y-4 sm:space-y-6 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight text-balance">
            Honoring Lives with Dignity and Compassion
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed">
            At Serenity Funeral Home, we understand that saying goodbye is never easy. We're here to provide compassionate care, professional guidance, and meaningful services to help you celebrate the life of your loved one.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <a
              href="#categories"
              className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm sm:text-base w-full sm:w-auto"
            >
              Explore Services
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium text-sm sm:text-base w-full sm:w-auto"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
