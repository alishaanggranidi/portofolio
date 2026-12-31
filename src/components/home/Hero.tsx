import { Download, Github, Linkedin, Mail } from "lucide-react";

const facts = [
  { value: "3.80", label: "GPA, Bachelor of Informatics, Cum Laude" },
  { value: "ICEB 2026", label: "Conference paper, co-author and presenter" },
  { value: "Megavision", label: "AI Engineer since June 2026" },
  { value: "3 roles", label: "in student leadership, including treasurer" },
];

const socials = [
  { href: "https://linkedin.com/in/alishaanggranidi", label: "LinkedIn", icon: Linkedin },
  { href: "https://github.com/alishaanggranidi", label: "GitHub", icon: Github },
  { href: "mailto:anggranidi@gmail.com", label: "Email", icon: Mail },
];

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto pt-8 md:pt-16">
      <div className="grid md:grid-cols-[1fr_340px] gap-10 md:gap-16 items-center">
        <div>
          <p className="text-pink-accent font-semibold mb-4">AI Engineer at Megavision, Master's student at ITS</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.08] text-ink">
            Alisha Anggranidi Salsabila
          </h1>
          <p className="mt-6 text-lg md:text-xl text-ink/75 max-w-xl leading-relaxed">
            I turn data into decisions and explain technical work clearly. My work
            covers data quality, machine learning, and connecting AI tools to the
            systems people already use.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/pdf/Alisha_Anggranidi_Salsabila_CV.pdf" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-pink-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-ink transition-colors">
              <Download size={18} /> Download CV
            </a>
            <a href="/pdf/Alisha_Anggranidi_Salsabila_Portofolio.pdf" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-xl font-semibold border border-ink/20 hover:border-pink-accent hover:text-pink-accent transition-colors">
              Portfolio PDF
            </a>
            <div className="flex gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                  className="p-3 text-ink/75 hover:text-pink-accent transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <img src="/images/profile.jpeg" alt="Alisha Anggranidi Salsabila"
          className="w-full max-w-[340px] aspect-[4/5] object-cover rounded-2xl" />
      </div>

      <dl className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {facts.map((fact) => (
          <div key={fact.value} className="border-t-2 border-pink-accent pt-4 flex flex-col">
            <dt className="order-2 mt-1 text-sm text-ink/75">{fact.label}</dt>
            <dd className="text-xl md:text-2xl font-bold">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
