import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

// Section Services mengikuti desain referensi "YogaLab Portfolio":
// grid kartu statis berisi 6 layanan (teks Inggris dari referensi),
// menggantikan section orbit sebelumnya. CTA tiap kartu membuka WhatsApp
// dengan pesan otomatis sesuai layanan — nomor ASLI pemilik portofolio.
const waNumber = profile.phone.replace(/\D/g, "").replace(/^0/, "62");

const SERVICES: { title: string; desc: string; icon: React.ReactNode }[] = [
  {
    title: "Full Stack Web Development",
    desc: "From frontend to backend, I build complete web applications tailored to your needs. Whether it's a business platform, internal tool, or even a custom web app.",
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="12.5" rx="2" />
        <path d="M12 20.5v-3.5M8.5 20.5h7" strokeLinecap="round" />
        <path d="M10.2 8.3l4.3 2.7-4.3 2.7z" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Mobile App Development",
    desc: "I build Android and Flutter apps designed for everyday use, from field operations and sales activities to employee management and internal workflows.",
    icon: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M10.8 17.8h2.4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Database & API Development",
    desc: "I work with databases and APIs to keep your applications connected and running smoothly, from structuring data to integrating third-party services.",
    icon: (
      <>
        <ellipse cx="12" cy="5.6" rx="7" ry="2.7" />
        <path d="M5 5.6v12.8c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V5.6" />
        <path d="M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" />
      </>
    ),
  },
  {
    title: "Payment Gateway Integration",
    desc: "Need to accept online payments? I can integrate payment gateways like Midtrans and set up automated processes to handle transactions and service activation.",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2.5" />
        <path d="M3 10h18" />
        <path d="M16.5 15h.01" strokeLinecap="round" strokeWidth="2.2" />
      </>
    ),
  },
  {
    title: "Automation & AI Integration",
    desc: "I help automate repetitive tasks using scripts, AI, and custom workflows, so you can spend less time on manual work and more time getting things done.",
    icon: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <path
          d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    title: "Deployment & SEO Optimization",
    desc: "I help get your website online, from deployment and domain setup to basic SEO and Google Search Console, making it easier for people to find your site.",
    icon: (
      <>
        <path
          d="M20 12a8 8 0 1 1-2.34-5.66M20 3.5V8h-4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="layanan" className="border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 min-[900px]:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">Service I Offer</h2>
            <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
              Choose the services that best fit your needs. For custom package services, feel free
              to contact me through the WhatsApp button.
            </p>
          </div>
          <span aria-hidden className="mt-5 block h-px w-full bg-zinc-200 dark:bg-[rgba(160,180,255,0.14)]" />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-[rgba(160,180,255,0.14)] dark:bg-[#0d1428]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-8 w-8 text-[#2e6bff]"
                  aria-hidden="true"
                >
                  {s.icon}
                </svg>
                <h3 className="mt-4 text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {s.desc}
                </p>
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo Yuga, saya tertarik dengan layanan ${s.title}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2e6bff] hover:underline"
                >
                  Start Project →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
