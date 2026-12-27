/**
 * All Indonesian copy, assembled from the per-topic modules in data/id.
 * Typed as `Content` (type-only import — no runtime cycle with data/content),
 * so a missing or misshapen translation is a compile error.
 */
import type { Content } from "@/data/content";
import { businessModel } from "@/data/id/business";
import { ui } from "@/data/id/ui";
import { visionMission, team, profile, history, values } from "@/data/id/about";
import { partners, ecosystem } from "@/data/id/partners";
import { minerva, minervaApps, argus, flux, dataPosture } from "@/data/id/products";
import {
  whoWeAre,
  industrialChallenge,
  implementationStages,
  applications,
  whyFutureTech,
  whyFutureTechPositioning,
} from "@/data/id/profile";
import { industries } from "@/data/id/industries";
import { flowStages, foundationLayers, technologyPrinciples, technologyTopics } from "@/data/id/technology";
import { projects, capabilities, capabilityMaturity, hackathonRecognition } from "@/data/id/projects";
import { news } from "@/data/id/news";
import { hackathonArticle } from "@/data/id/hackathon";

export const idContent: Content = {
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
