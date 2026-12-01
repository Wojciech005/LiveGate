import type { Page, Team } from "@/lib/types";

export const teams: Team[] = [
  { id: "team-content", name: "Content" },
  { id: "team-media", name: "Media" },
];

export const pages: Page[] = [
  {
    id: "page-1",
    title: "Winter Sale Landing Page",
    url: "https://example.com/winter-sale",
    status: "draft",
    requestedByTeamId: "team-content",
    requiredTeamIds: ["team-content", "team-media"],
    createdAt: "2026-11-20T09:00:00Z",
  },
  {
    id: "page-2",
    title: "About Us Refresh",
    url: "https://example.com/about",
    status: "in_review",
    requestedByTeamId: "team-content",
    requiredTeamIds: ["team-content"],
    createdAt: "2026-11-22T14:30:00Z",
  },
  {
    id: "page-3",
    title: "Product Video Gallery",
    url: "https://example.com/videos",
    status: "approved",
    requestedByTeamId: "team-media",
    requiredTeamIds: ["team-media", "team-content"],
    createdAt: "2026-11-24T11:15:00Z",
  },
  {
    id: "page-4",
    title: "Press Kit",
    url: "https://example.com/press",
    status: "live",
    requestedByTeamId: "team-media",
    requiredTeamIds: ["team-media"],
    createdAt: "2026-11-10T08:45:00Z",
  },
  {
    id: "page-5",
    title: "Old Pricing Page",
    url: "https://example.com/pricing-old",
    status: "rejected",
    requestedByTeamId: "team-content",
    requiredTeamIds: ["team-content", "team-media"],
    createdAt: "2026-11-05T16:00:00Z",
  },
];

export function getPageById(id: string): Page | undefined {
  return pages.find((page) => page.id === id);
}

export function getTeamName(teamId: string): string {
  return teams.find((team) => team.id === teamId)?.name ?? "Unknown team";
}
