import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";

export const metadata = {
  title: "Articles | BelleVie",
  description: "Read the latest stories and healthcare insights from BelleVie Global Health Services.",
};

const articles = [
  {
    category: "BelleVie Story",
    title: "Story of BelleVie Global Health Services",
    excerpt: "Discover the vision, people and mission behind BelleVie — from an idea that started in 2015 to a connected healthcare future for every family in Bangladesh.",
    date: "Nov 09, 2026",
    image: "/images/articles/china-agreement-signing-ceremony.jpeg",
    href: "/article",
  },
];

export default function ArticlesPage() {
  return (
    <main className="min-h-[70vh] bg-white px-4 py-14 dark:bg-black sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between border-b border-zinc-200 pb-5 dark:border-zinc-800">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#33c2df]">BelleVie Journal</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">Articles</h1>
          </div>
          <p className="hidden max-w-sm text-right text-sm leading-6 text-zinc-500 sm:block">Stories, ideas and insights about a better connected healthcare future.</p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.href} href={article.href} className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:-translate-y-1 hover:border-[#33c2df]/50 hover:shadow-xl hover:shadow-[#33c2df]/10 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="relative aspect-[1.8/1] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <Image src={article.image} alt={article.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#33c2df]">{article.category}</span>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-black leading-snug text-zinc-900 transition-colors group-hover:text-[#33c2df] dark:text-white">{article.title}</h2>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{article.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 text-[11px] font-bold text-zinc-400 dark:border-zinc-800">
                  <span className="flex items-center gap-1.5"><CalendarDays size={13} /> {article.date}</span>
                  <span className="flex items-center gap-1.5"><Clock3 size={13} /> 5 min read <ArrowUpRight size={15} className="text-[#33c2df] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
