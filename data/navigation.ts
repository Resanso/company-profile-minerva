import type { Content } from "@/data/content";
import { fill } from "@/lib/i18n";

/**
 * Site navigation — drives the mega menu, the mobile menu and the footer, so
 * a page added here shows up everywhere at once. Built per locale from the
 * content bundle; hrefs stay unprefixed (the Link wrapper adds the locale).
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  href: string;
  intro: string;
  /** Label for the "explore" link in the panel and the mobile overview link. */
  overviewLabel: string;
  groups: NavGroup[];
  featured?: { eyebrow: string; title: string; href: string; image?: string };
}

export function buildNavigation(c: Content): NavItem[] {
  const n = c.ui.nav;
  const featured = c.projects[0];
  const projectLink = (p: Content["projects"][number]) => ({
    label: p.shortTitle,
    href: `/projects/${p.slug}`,
    description: p.status,
  });

  return [
    {
      label: n.technology.label,
      href: "/technology",
      intro: n.technology.intro,
      overviewLabel: fill(c.ui.common.explore, { label: n.technology.label }),
      groups: [
        {
          title: n.technology.approach,
          links: [
            { label: n.technology.challenge, href: "/technology#challenge" },
            { label: n.technology.chain, href: "/technology#chain" },
            { label: n.technology.foundation, href: "/technology#foundation" },
            { label: n.technology.implementation, href: "/technology#implementation" },
          ],
        },
        {
          title: n.technology.applications,
          links: c.applications.map((a) => ({ label: a.title, href: "/technology#applications" })),
        },
      ],
    },
    {
      label: n.minerva.label,
      href: "/minerva",
      intro: n.minerva.intro,
      overviewLabel: fill(c.ui.common.explore, { label: n.minerva.label }),
      groups: [
        {
          title: n.minerva.platform,
          links: [
            { label: n.minerva.overview, href: "/minerva" },
            { label: n.minerva.today, href: "/minerva#today" },
            { label: n.minerva.posture, href: "/minerva#data" },
            { label: n.minerva.inTheField, href: "/minerva#in-the-field" },
          ],
        },
        {
          title: n.minerva.capabilities,
          links: c.minervaApps.map((a) => ({ label: a.name, href: `/minerva#${a.id}`, description: a.tagline })),
        },
      ],
    },
    {
      label: n.projects.label,
      href: "/projects",
      intro: n.projects.intro,
      overviewLabel: fill(c.ui.common.explore, { label: n.projects.label }),
      groups: [
        { title: n.projects.pilots, links: c.projects.filter((p) => p.stage === "Pilot").map(projectLink) },
        { title: n.projects.integratex, links: c.projects.filter((p) => p.stage === "PoC").map(projectLink) },
      ].filter((g) => g.links.length > 0),
      featured: {
        eyebrow: featured.status,
        title: featured.title,
        href: `/projects/${featured.slug}`,
        image: featured.image?.src,
      },
    },
    {
      label: n.industries.label,
      href: "/industries",
      intro: n.industries.intro,
      overviewLabel: fill(c.ui.common.explore, { label: n.industries.label }),
      groups: [
        {
          title: n.industries.group,
          links: c.industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
        },
      ],
    },
    {
      label: n.company.label,
      href: "/about",
      intro: n.company.intro,
      overviewLabel: n.company.about,
      groups: [
        {
          title: n.company.about,
          links: [
            { label: n.company.aboutUs, href: "/about" },
            { label: n.company.vision, href: "/about#vision" },
            { label: n.company.whyUs, href: "/about#why-us" },
            { label: n.company.team, href: "/about#team" },
            { label: n.company.businessModel, href: "/#business-model" },
          ],
        },
        {
          title: n.company.updates,
          links: [
            { label: n.company.ecosystem, href: "/about#ecosystem" },
            { label: n.company.news, href: "/news" },
            { label: n.company.contact, href: "/contact" },
          ],
        },
      ],
    },
  ];
}
