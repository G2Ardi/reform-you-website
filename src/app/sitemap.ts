import type { MetadataRoute } from "next";
import { getAlleStandorte } from "@/lib/repositories/standorte";
import { basisUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const SEITEN: { pfad: string; prioritaet: number; haeufigkeit: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { pfad: "", prioritaet: 1, haeufigkeit: "weekly" },
  { pfad: "/kurse", prioritaet: 0.9, haeufigkeit: "weekly" },
  { pfad: "/buchen", prioritaet: 0.9, haeufigkeit: "daily" },
  { pfad: "/credits", prioritaet: 0.8, haeufigkeit: "monthly" },
  { pfad: "/studio", prioritaet: 0.7, haeufigkeit: "monthly" },
  { pfad: "/gutschein", prioritaet: 0.7, haeufigkeit: "monthly" },
  { pfad: "/kontakt", prioritaet: 0.6, haeufigkeit: "yearly" },
  { pfad: "/agb", prioritaet: 0.2, haeufigkeit: "yearly" },
  { pfad: "/impressum", prioritaet: 0.2, haeufigkeit: "yearly" },
  { pfad: "/datenschutz", prioritaet: 0.2, haeufigkeit: "yearly" },
  { pfad: "/konto-loeschen", prioritaet: 0.2, haeufigkeit: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const basis = basisUrl();
  const standorte = await getAlleStandorte();
  const jetzt = new Date();
  return [
    { url: `${basis}/`, lastModified: jetzt, changeFrequency: "monthly", priority: 1 },
    ...standorte.flatMap((s) =>
      SEITEN.map((p) => ({
        url: `${basis}/${s.slug}${p.pfad}`,
        lastModified: jetzt,
        changeFrequency: p.haeufigkeit,
        priority: p.prioritaet,
      })),
    ),
  ];
}
