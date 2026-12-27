import type { Locale } from "@/lib/i18n";
import { ui } from "@/data/en/ui";
import { visionMission, team, profile, history, values } from "@/data/en/about";
import { partners, ecosystem } from "@/data/en/partners";
import { minerva, minervaApps, argus, flux, dataPosture } from "@/data/en/products";
import {
  whoWeAre,
  industrialChallenge,
  implementationStages,
  applications,
  whyFutureTech,
  whyFutureTechPositioning,
} from "@/data/en/profile";
import { industries } from "@/data/en/industries";
import { flowStages, foundationLayers, technologyPrinciples, technologyTopics } from "@/data/en/technology";
import { projects, capabilities, capabilityMaturity, hackathonRecognition } from "@/data/en/projects";
import { news } from "@/data/en/news";
import { hackathonArticle } from "@/data/en/hackathon";
import { businessModel } from "@/data/en/business";
import { idContent } from "@/data/id";

/**
 * All copy for one locale. English is the source of truth; the Indonesian
 * bundle (data/id) is typed as `Content`, so a missing or misshapen
 * translation is a compile error, not a half-translated page.
 */
export const enContent = {
  ui,
  visionMission,
  team,
  profile,
  history,
  values,
  partners,
  ecosystem,
  minerva,
  minervaApps,
  argus,
  flux,
  dataPosture,
  whoWeAre,
  industrialChallenge,
  implementationStages,
  applications,
  industries,
  whyFutureTech,
  whyFutureTechPositioning,
  flowStages,
  foundationLayers,
  technologyPrinciples,
  technologyTopics,
  projects,
  capabilities,
  capabilityMaturity,
  hackathonRecognition,
  news,
  hackathonArticle,
  businessModel,
};

export type Content = typeof enContent;

export function getContent(lang: Locale): Content {
  return lang === "id" ? idContent : enContent;
}

export function getProject(lang: Locale, slug: string) {
  return getContent(lang).projects.find((p) => p.slug === slug);
}
