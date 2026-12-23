import Image from "next/image";
import Link from "next/link";

// Real people behind the product: the strongest trust signal for a hospital owner.
const PEOPLE = [
  { name: "Dr Md Taquedis Noori", role: "Co-founder, Medical Advisor", cred: "MS, MCh Urology (IPGMER & SSKM Hospital)", img: "/assets/Taquedis Noori.webp" },
  { name: "Md Tasquil Noori", role: "Co-founder, Tech Lead", cred: "BTech, NIT Warangal", img: "/assets/Tasquil_Noori.webp" },
  { name: "Md Aquib", role: "Co-founder, Product Manager", cred: "IIT Bombay alumnus", img: "" },
  { name: "Dr Md Tabish Noori", role: "Healthcare Research Advisor", cred: "Research Fellow, Imperial College London", img: "/assets/Tabish Noori.webp" },
];

export default function TeamStrip() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="team-title">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <h2 id="team-title" className="font-display text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#12203A] sm:text-5xl">
            Built by doctors and engineers, together
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3D4A5F]">
            A surgeon on the founding team checks every clinical workflow. The software runs every day in hospitals in Kishanganj and Purnea, and what we learn there goes straight back into the product.
          </p>
          <Link href="/team" className="mt-8 inline-flex h-12 items-center rounded-[4px] border border-[#C9C2B4] px-6 font-medium text-[#12203A] transition-colors hover:border-[#12203A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]">
            Meet the whole team
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:col-span-8">
          {PEOPLE.map((p) => (
            <li key={p.name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-transparent">
                {p.img ? (
                  <Image src={p.img} alt={p.name} fill sizes="(min-width: 1024px) 200px, 45vw" className="object-cover object-top grayscale-[15%]" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center font-display text-4xl font-semibold text-[#0E7A70]/70">
                    {p.name.split(" ").slice(-2).map((w) => w[0]).join("")}
                  </span>
                )}
              </div>
              <p className="mt-3 font-display font-semibold leading-tight text-[#12203A]">{p.name}</p>
              <p className="mt-0.5 text-sm text-[#0E7A70]">{p.role}</p>
              <p className="mt-1 text-sm leading-snug text-[#5A6578]">{p.cred}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
