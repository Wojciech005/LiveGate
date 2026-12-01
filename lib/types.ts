export type Team = {
  id: string;
  name: string;
};

export type PageStatus = "draft" | "in_review" | "approved" | "live" | "rejected";

export type Page = {
  id: string;
  title: string;
  url: string;
  status: PageStatus;
  requestedByTeamId: string;
  requiredTeamIds: string[];
  createdAt: string; // ISO 8601 date string, e.g. "2026-11-20T09:00:00Z"
};

export type ApprovalDecision = "approved" | "rejected";

export type Approval = {
  id: string;
  pageId: string;
  teamId: string;
  decision: ApprovalDecision;
  comment: string;
  createdAt: string; // ISO 8601 date string
};
