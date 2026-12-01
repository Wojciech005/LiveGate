import type { Approval, Page } from "@/lib/types";

export type TeamApprovalState = "approved" | "rejected" | "pending";

export type TeamApproval = {
  teamId: string;
  state: TeamApprovalState;
};

/**
 * For each team the page requires, work out where that team stands.
 * - No decision from the team yet -> "pending"
 * - If a team decided more than once, its most recent decision counts.
 * Approvals for other pages, or from teams that aren't required, are ignored.
 */
export function getTeamApprovalState(
  page: Page,
  approvals: Approval[],
): TeamApproval[] {
  return page.requiredTeamIds.map((teamId) => {
    const teamDecisions = approvals
      .filter((a) => a.pageId === page.id && a.teamId === teamId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt)); // oldest first

    const latest = teamDecisions[teamDecisions.length - 1];

    return {
      teamId,
      state: latest ? latest.decision : "pending",
    };
  });
}

/**
 * A page can go live only when every required team has approved it.
 * (If every team approved, then by definition none rejected.)
 */
export function canGoLive(page: Page, approvals: Approval[]): boolean {
  const teamStates = getTeamApprovalState(page, approvals);

  if (teamStates.length === 0) {
    return false;
  }

  return teamStates.every((team) => team.state === "approved");
}
