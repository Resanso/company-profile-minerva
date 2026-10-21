/**
 * All Indonesian copy, assembled from the per-topic modules in data/id.
 * Typed as `Content` (type-only import — no runtime cycle with data/content),
 * so a missing or misshapen translation is a compile error.
 */
import type { Content } from "@/data/content";
import { ui } from "@/data/id/ui";
import { visionMission, team } from "@/data/id/about";
import { partners, ecosystem } from "@/data/id/partners";
import { products, minervaArchitecture } from "@/data/id/products";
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
import { projects, capabilities, hackathonRecognition } from "@/data/id/projects";
import { news } from "@/data/id/news";
import { hackathonArticle } from "@/data/id/hackathon";

export const idContent: Content = {
  ui,
  visionMission,
  team,
  partners,
  ecosystem,
  products,
  minervaArchitecture,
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
  hackathonRecognition,
  news,
  hackathonArticle,
};
