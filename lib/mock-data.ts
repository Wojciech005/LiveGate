import type { Approval, Page, Team } from "@/lib/types";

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
    requiredTeamIds: ["team-content", "team-media"],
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

// page-1: no approvals yet (all pending)
// page-2: partially approved (Content yes, Media pending)
// page-3: fully approved
// page-4: fully approved (only Media required)
// page-5: rejected by Media
export const approvals: Approval[] = [
  {
    id: "approval-1",
    pageId: "page-2",
    teamId: "team-content",
    decision: "approved",
    comment: "Copy looks good.",
    createdAt: "2026-11-23T10:00:00Z",
  },
  {
    id: "approval-2",
    pageId: "page-3",
    teamId: "team-media",
    decision: "approved",
    comment: "Videos are final.",
    createdAt: "2026-11-25T09:30:00Z",
  },
  {
    id: "approval-3",
    pageId: "page-3",
    teamId: "team-content",
    decision: "approved",
    comment: "Captions checked.",
    createdAt: "2026-11-25T13:00:00Z",
  },
  {
    id: "approval-4",
    pageId: "page-4",
    teamId: "team-media",
    decision: "approved",
    comment: "Ready to publish.",
    createdAt: "2026-11-11T08:00:00Z",
  },
  {
    id: "approval-5",
    pageId: "page-5",
    teamId: "team-content",
    decision: "approved",
    comment: "Fine from our side.",
    createdAt: "2026-11-06T09:00:00Z",
  },
  {
    id: "approval-6",
    pageId: "page-5",
    teamId: "team-media",
    decision: "rejected",
    comment: "Images are outdated.",
    createdAt: "2026-11-06T15:00:00Z",
  },
];

export function getApprovalsForPage(pageId: string): Approval[] {
  return approvals.filter((approval) => approval.pageId === pageId);
}

export function getPageById(id: string): Page | undefined {
  return pages.find((page) => page.id === id);
}

export function getTeamName(teamId: string): string {
  return teams.find((team) => team.id === teamId)?.name ?? "Unknown team";
}
