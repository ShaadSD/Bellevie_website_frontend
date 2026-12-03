import { ArrowRight, HeartPulse, MapPin, Users, Wifi } from "lucide-react";

export const metadata = {
  title: "Story of BelleVie | BelleVie Global Health Services",
  description: "The story, vision and mission behind BelleVie Global Health Services.",
};

const visionaries = [
  {
    name: "Omar Tasiq",
    role: "The Original Vision",
    text: "An integrated healthcare platform and a nationwide network bringing healthcare facilitation to every doorstep.",
    icon: MapPin,
  },
  {
    name: "Mahboob Zaman",
    role: "The Technology Vision",
    text: "Digital healthcare innovation, Electronic Health Records and personal Digital Twin technology.",
    icon: Wifi,
  },
  {
    name: "Farhad Ahmed",
    role: "The Social and Business Vision",
    text: "International connectivity, strategic partnerships and a sustainable approach to serving families.",
    icon: Users,
  },
];

export default function ArticlePage() {
  return (
    <article className="overflow-hidden bg-white dark:bg-black">
      <header className="relative isolate bg-zinc-950 px-4 py-24 text-white sm:px-6 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(51,194,223,0.26),transparent_42%)]" />
        <div className="mx-auto max-w-5xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#33c2df]">
            <span className="h-px w-10 bg-[#33c2df]" /> Our story
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Story of BelleVie Global Health Services.
          </h1>
          <p className="mt-8 max-w-2xl text-xl font-medium leading-relaxed text-zinc-300 sm:text-2xl">
            BelleVie – It&apos;s a Story of a Beautiful Life
          </p>
          <div className="mt-10 grid gap-4 text-sm font-bold uppercase tracking-widest text-zinc-400 sm:grid-cols-3">
            <span>One Vision</span><span>Three Minds</span><span>One Mission</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-20 grid gap-8 border-b border-zinc-200 pb-16 dark:border-zinc-800 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#33c2df]">The big idea</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              From Every District to Every Doorstep
            </h2>
          </div>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Connecting Bangladesh to a better healthcare future means making healthcare services easier to find, access and manage for every family — wherever they live.
          </p>
        </div>

        <section className="grid gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-20">
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">A Dream That Started in 2015</h2>
          <div className="space-y-6 text-base leading-8 text-zinc-600 dark:text-zinc-300">
            <p>BelleVie&apos;s story began in 2015 with a simple but ambitious vision: to make healthcare services easier to find, access, and manage for every family in Bangladesh.</p>
            <p>Omar Tasiq, the originator of the idea, envisioned an integrated healthcare platform that would connect people with hospitals, specialist doctors, diagnostic centres, pharmacies, ambulance services, home healthcare, telemedicine and international medical facilities. He believed that people should not have to struggle to find the right healthcare service or navigate a complicated system on their own.</p>
            <p>But his vision was never limited to a digital platform. He wanted to take healthcare facilitation beyond major cities and bring it closer to people in every district of the country. This led to the concept of BelleVie Community Healthcare Network Centres — a nationwide network of locally operated healthcare facilitation centres connecting communities with a wider network of healthcare providers.</p>
          </div>
        </section>

        <section className="mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#33c2df]">Shared purpose</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Three Visionaries, One Shared Mission</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">Different expertise, one shared belief: healthcare in Bangladesh needs to be better connected.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {visionaries.map(({ name, role, text, icon: Icon }) => (
              <div key={name} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#33c2df]/10 text-[#33c2df]"><Icon size={22} /></div>
                <h3 className="mt-7 text-xl font-black text-zinc-900 dark:text-white">{name}</h3>
                <p className="mt-2 text-xs font-black uppercase tracking-widest text-[#33c2df]">{role}</p>
                <p className="mt-5 leading-7 text-zinc-600 dark:text-zinc-300">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-20">
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">One Platform, Multiple Healthcare Services</h2>
          <div className="space-y-6 text-base leading-8 text-zinc-600 dark:text-zinc-300">
            <p>BelleVie aims to bring a wide range of healthcare services together through one organised digital platform. People will be able to discover and access hospitals, specialist doctors, diagnostic services, pharmacies, ambulance facilities, telemedicine, nursing, physiotherapy, home healthcare, counselling and international treatment support.</p>
            <p>Instead of navigating a fragmented healthcare system alone, individuals and families can receive organised assistance in finding suitable healthcare providers and coordinating their healthcare journey.</p>
            <p>BelleVie also aims to connect Bangladeshi patients with international hospitals and medical partners in countries including India, Thailand and China, helping them explore specialised treatment options and receive assistance with appointments, treatment coordination and related arrangements.</p>
          </div>
        </section>

        <section className="mt-24 rounded-[2rem] bg-[#33c2df] p-8 text-white sm:p-12">
          <div className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em]"><HeartPulse size={20} /> A connected network</div>
          <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">BelleVie Network Centres – From Every District to Every Doorstep</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90">One of the most important pillars of the BelleVie vision is the gradual establishment of BelleVie Community Healthcare Network Centres across every district of Bangladesh.</p>
          <p className="mt-5 max-w-3xl leading-8 text-white/90">These centres will serve as local healthcare connectivity and facilitation points, bridging the gap between communities and healthcare providers. They will combine the convenience of digital technology with personal, human assistance.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Finding hospitals, specialist doctors and diagnostic facilities.",
              "Arranging medical appointments and consultations.",
              "Accessing ambulance, pharmacy and home healthcare services.",
              "Connecting with healthcare providers in Dhaka and other districts.",
              "Exploring international treatment opportunities.",
              "Enrolling in available healthcare membership and service programmes.",
            ].map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-white/10 p-4 leading-6"><ArrowRight className="mt-1 shrink-0" size={17} />{item}</div>)}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Beyond Healthcare Discovery</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">BelleVie aims to go beyond healthcare discovery by developing a Digital Twin-based personal healthcare ecosystem.</p>
          </div>
          <div className="space-y-6 leading-8 text-zinc-600 dark:text-zinc-300">
            <p>Through the integration of Electronic Health Records, medical history, diagnostic reports, consultation information and follow-up records, the platform seeks to help individuals maintain an organised and connected healthcare profile.</p>
            <p>The objective is to move away from scattered medical information and disconnected healthcare experiences towards a more continuous and coordinated healthcare journey.</p>
            <p>Technology will provide the connectivity, healthcare partners will provide professional services, and the Network Centres will bring human assistance closer to the people.</p>
          </div>
        </section>

        <section className="mt-24 border-t border-zinc-200 pt-16 text-center dark:border-zinc-800">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#33c2df]">A mission towards a beautiful life</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">Beyond Healthcare. Towards a Beautiful Life.</h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">BelleVie is more than a digital healthcare platform. It is an evolving vision to connect healthcare services, technology, international partnerships and local communities through one integrated ecosystem.</p>
          <p className="mx-auto mt-5 max-w-3xl text-lg font-bold leading-8 text-zinc-900 dark:text-white">Your Health Services, Connected in One Platform.<br />From Every District to Every Doorstep.</p>
        </section>
      </div>
    </article>
  );
}
