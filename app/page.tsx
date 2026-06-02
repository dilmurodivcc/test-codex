const trustedBrands = ["NovaBank", "Cloudline", "MedixPro", "GreenCart", "UrbanPay", "Atlas Labs"];

const pricePlans = [
  {
    name: "Launch",
    price: "$1,200",
    description: "For startups validating a product idea.",
    features: ["Landing page", "UI kit", "Basic analytics"],
  },
  {
    name: "Scale",
    price: "$4,800",
    description: "For growing teams that need robust software.",
    features: ["Web app", "API integration", "Admin dashboard"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "$9,500",
    description: "For complex systems and long-term product teams.",
    features: ["Architecture audit", "Dedicated squad", "24/7 support"],
  },
];

const stats = [
  { value: "8+", label: "years building products" },
  { value: "120", label: "projects delivered" },
  { value: "34", label: "engineers and designers" },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:px-8">
        <nav className="flex items-center justify-between rounded-full border border-cyan-100 bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
          <a href="#hero" className="text-2xl font-black tracking-tight text-brand-900">
            udevs
          </a>
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#about" className="hover:text-brand-600">About</a>
            <a href="#brands" className="hover:text-brand-600">Brands</a>
            <a href="#pricing" className="hover:text-brand-600">Pricing</a>
            <a href="#contacts" className="hover:text-brand-600">Contacts</a>
          </div>
          <a
            href="#contacts"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-brand-900"
          >
            Start project
          </a>
        </nav>

        <div id="hero" className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-200 bg-brand-50 px-4 py-2 text-sm font-bold text-brand-900">
              Custom software, mobile apps, and cloud platforms
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-ink md:text-7xl">
              Build digital products faster with udevs.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              We are a mock IT company that turns business ideas into clean interfaces,
              scalable backends, and measurable customer experiences.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#pricing" className="rounded-full bg-ink px-7 py-4 text-center font-bold text-white transition hover:bg-brand-900">
                View price list
              </a>
              <a href="#about" className="rounded-full border border-slate-200 bg-white px-7 py-4 text-center font-bold text-ink transition hover:border-brand-500 hover:text-brand-600">
                Learn about us
              </a>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-cyan-100 bg-white p-6 shadow-glow">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="mb-8 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-5">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-cyan-200">Sprint velocity</p>
                  <p className="mt-2 text-4xl font-black">+42%</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-sm text-cyan-200">Uptime</p>
                    <p className="mt-2 text-2xl font-black">99.9%</p>
                  </div>
                  <div className="rounded-2xl bg-brand-500 p-5 text-brand-900">
                    <p className="text-sm font-bold">Deploys</p>
                    <p className="mt-2 text-2xl font-black">1.8k</p>
                  </div>
                </div>
                <div className="h-28 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 rounded-[2rem] bg-white p-8 shadow-sm md:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-600">About us</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-ink">A product partner for ambitious teams.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Udevs designs and develops mock business software for fintech, retail,
              healthcare, and logistics teams. Our random sample team combines product
              strategy, UX/UI design, full-stack engineering, QA, and DevOps.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-3xl font-black text-brand-900">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-600">Trusted brands</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-ink">Random companies that trust udevs</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {trustedBrands.map((brand) => (
            <div key={brand} className="rounded-3xl border border-cyan-100 bg-white px-5 py-8 text-center text-lg font-black text-slate-700 shadow-sm">
              {brand}
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-600">Price list</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-ink">Simple packages for mock projects</h2>
          </div>
          <p className="max-w-xl text-slate-600">Choose a sample plan and customize it with extra discovery, integrations, or support hours.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricePlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-[2rem] border p-8 shadow-sm ${
                plan.featured ? "border-brand-500 bg-brand-900 text-white shadow-glow" : "border-cyan-100 bg-white text-ink"
              }`}
            >
              <h3 className="text-2xl font-black">{plan.name}</h3>
              <p className={`mt-3 ${plan.featured ? "text-cyan-100" : "text-slate-600"}`}>{plan.description}</p>
              <p className="mt-8 text-5xl font-black">{plan.price}</p>
              <p className={`mt-2 text-sm ${plan.featured ? "text-cyan-100" : "text-slate-500"}`}>starting price</p>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 font-semibold">
                    <span className={`h-2.5 w-2.5 rounded-full ${plan.featured ? "bg-brand-500" : "bg-brand-600"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="contacts" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] bg-ink p-8 text-white lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Contacts</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Tell us about your next idea.</h2>
            <p className="mt-5 text-slate-300">Mock address: 27 Digital Avenue, Suite 404, Tashkent. We reply within one business day.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href="mailto:hello@udevs.example" className="rounded-3xl bg-white/10 p-6 transition hover:bg-white/15">
              <p className="text-sm font-bold text-cyan-300">Email</p>
              <p className="mt-2 text-xl font-black">hello@udevs.example</p>
            </a>
            <a href="tel:+998901234567" className="rounded-3xl bg-white/10 p-6 transition hover:bg-white/15">
              <p className="text-sm font-bold text-cyan-300">Phone</p>
              <p className="mt-2 text-xl font-black">+998 90 123 45 67</p>
            </a>
            <div className="rounded-3xl bg-white/10 p-6 sm:col-span-2">
              <p className="text-sm font-bold text-cyan-300">Office hours</p>
              <p className="mt-2 text-xl font-black">Monday — Friday, 09:00 — 18:00</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyan-100 bg-white/80 px-6 py-10 backdrop-blur lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm font-semibold text-slate-500 md:flex-row md:items-center">
          <p className="text-2xl font-black text-brand-900">udevs</p>
          <p>© 2026 udevs. Mock data landing page built with Next.js and Tailwind CSS.</p>
          <div className="flex gap-5">
            <a href="#about" className="hover:text-brand-600">About</a>
            <a href="#pricing" className="hover:text-brand-600">Pricing</a>
            <a href="#contacts" className="hover:text-brand-600">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
