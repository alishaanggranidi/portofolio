type Entry = { title: string; org: string; period: string; points?: string[] };

const work: Entry[] = [
  {
    title: "AI Engineer",
    org: "PT Cemerlang Multimedia (Megavision)",
    period: "Jun 2026 – Present",
    points: [
      "Audit data quality and validate query logic across multiple databases, then trace and fix discrepancies.",
      "Resolve integration issues between AI tools, regional databases, and enterprise systems (Model Context Protocol), and support users with access and configuration.",
      "Maintain AI governance frameworks so that prompts, schemas, and documentation stay accurate and in sync.",
    ],
  },
  {
    title: "AI Developer Intern",
    org: "PT Infomedia Nusantara",
    period: "Jul 2025 – Jan 2026",
    points: [
      "Developed chatbots and voicebots with the team, including prompt design and AI API integration.",
      "Prepared managerial documents with the team, including an AI implementation framework and an AI maturity assessment across business units.",
    ],
  },
  {
    title: "Machine Learning Path Cohort",
    org: "Coding Camp powered by DBS Foundation",
    period: "Feb 2025 – Jul 2025",
    points: [
      "Completed training in supervised learning, model evaluation, and applied data analysis with Python.",
      "Top 5 most interactive participant in the English ILT weekly consultation.",
    ],
  },
  {
    title: "Teaching Assistant and Tutor",
    org: "Telkom University and HMIF",
    period: "Sep 2023 – Jan 2025",
    points: ["Taught problem-solving sessions, graded assignments, and gave feedback for Mathematical Logic and Discrete Mathematics."],
  },
];

const leadership: Entry[] = [
  {
    title: "General Treasurer II",
    org: "Aksara Jurnalistik Telkom University",
    period: "Feb 2025 – Oct 2025",
    points: ["Helped manage budgeting, financial records, and fund allocation, and coordinated accountability reports for activities."],
  },
  {
    title: "Head of Division (Central Social Intelligence)",
    org: "Aksara Jurnalistik Telkom University",
    period: "Feb 2023 – Nov 2024",
    points: ["Led the division, and led the planning and execution of the Podium magazine launch and public talk session (2024)."],
  },
  {
    title: "Business and Entrepreneurship Staff, Division Secretary",
    org: "HMIF Telkom University",
    period: "May 2024 – Mar 2025",
    points: ["Ran merchandise sales and business content, prepared plenary presentations, and managed reports and correspondence."],
  },
];

const events: Entry[] = [
  { title: "Paper Presenter, 10th International Conference on Economics and Business (ICEB)", org: "Universitas Airlangga", period: "12 Nov 2026" },
  { title: "Liaison Officer and Division Secretary, FORTRAN", org: "Informatics orientation, HMIF", period: "Jul 2024 – Dec 2024" },
  { title: "Event Planner, National Seminar on the Political Economy of Media", org: "Telkom University", period: "Sep 2023 – Oct 2023" },
  { title: "Committee, Homecoming Roadshow", org: "UKM Samalowa Telkom University", period: "2023 and 2024" },
  { title: "Social Media Content, CCI Media Management", org: "UKM reasoning in IT", period: "2023" },
  { title: "Competitive programming: COMPFEST 16 and Mage X ITS", org: "Participant", period: "2024" },
];

function Section({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-5">{title}</h2>
      {entries.map((entry) => (
        <article key={entry.title} className="grid md:grid-cols-[190px_1fr] gap-x-8 gap-y-1 glass rounded-3xl p-6 md:p-7 mb-4">
          <p className="text-sm font-medium text-ink/65 md:pt-1">{entry.period}</p>
          <div>
            <h3 className="text-lg font-bold">{entry.title}</h3>
            <p className="font-medium text-pink-accent">{entry.org}</p>
            {entry.points && (
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-ink/80 leading-relaxed marker:text-pink-accent">
                {entry.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

export default function ExperiencePage() {
  return (
    <div className="max-w-5xl mx-auto py-14 md:py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-12">Experience</h1>
      <Section title="Work" entries={work} />
      <Section title="Leadership and organizations" entries={leadership} />
      <Section title="Events and competitions" entries={events} />
    </div>
  );
}
