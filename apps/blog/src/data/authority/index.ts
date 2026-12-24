import {
  clusters as holisticClusters,
  pillar as holisticPillar,
} from "./butuncul-saglik";
import { applyExpansion } from "./expand";
import {
  clusters as getatClusters,
  pillar as getatPillar,
} from "./getat";
import {
  clusters as aestheticClusters,
  pillar as aestheticPillar,
} from "./medikal-estetik";
import { clusters as neutralClusters } from "./neutral-procedures";
import { clusters as questionClusters } from "./estetik-sorular";
import { clusters as questionClusters2 } from "./estetik-sorular-2";
import { clusters as questionClusters3 } from "./estetik-sorular-3";
import { clusters as growthGetatClusters } from "./seo-growth-getat";
import { clusters as growthEstetikClusters } from "./seo-growth-estetik";
import { clusters as hekimKalemindenClusters } from "./hekim-kaleminden";
import {
  clusters as yalovaClusters,
  pillar as yalovaPillar,
} from "./yalova-saglik";

export const pillars = [
  applyExpansion(holisticPillar),
  applyExpansion(aestheticPillar),
  applyExpansion(getatPillar),
  applyExpansion(yalovaPillar),
] as const;

export const clusters = [
  ...holisticClusters,
  ...aestheticClusters,
  ...getatClusters,
  ...yalovaClusters,
  ...neutralClusters,
  ...questionClusters,
  ...questionClusters2,
  ...questionClusters3,
  ...growthGetatClusters,
  ...growthEstetikClusters,
  ...hekimKalemindenClusters,
].map(applyExpansion);

export function getPillar(slug: string) {
  return pillars.find((pillar) => pillar.slug === slug);
}

export function getCluster(slug: string) {
  return clusters.find((cluster) => cluster.slug === slug);
}
