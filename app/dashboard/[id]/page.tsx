import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/status-badge";
import {
  canGoLive,
  getTeamApprovalState,
  type TeamApprovalState,
} from "@/lib/approval-logic";
import {
  getApprovalsForPage,
  getPageById,
  getTeamName,
  pages,
} from "@/lib/mock-data";

const STATE_TEXT_COLOR: Record<TeamApprovalState, string> = {
  approved: "text-green-700 dark:text-green-400",
  rejected: "text-red-700 dark:text-red-400",
  pending: "text-zinc-500",
};

// Tells Next.js which ids exist, so it can prerender these pages at build time.
// (Required here because `cacheComponents` is enabled in next.config.ts.)
export function generateStaticParams() {
  return pages.map((page) => ({ id: page.id }));
}

export default async function PageDetail({
  params,
}: PageProps<"/dashboard/[id]">) {
  const { id } = await params;
  const page = getPageById(id);

  if (!page) {
    notFound();
  }

  const approvals = getApprovalsForPage(page.id);
  const teamStates = getTeamApprovalState(page, approvals);
  const readyToGoLive = canGoLive(page, approvals);

  const createdDate = new Date(page.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main className="mx-auto w-full max-w-3xl p-8">
      <Link
        href="/dashboard"
        className="text-sm text-zinc-600 hover:underline dark:text-zinc-400"
      >
        ← Back to dashboard
      </Link>

      <h1 className="mt-4 mb-6 text-2xl font-semibold">{page.title}</h1>

      <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-3 text-sm">
        <dt className="font-medium text-zinc-500">URL</dt>
        <dd>
          <a
            href={page.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {page.url}
          </a>
        </dd>

        <dt className="font-medium text-zinc-500">Status</dt>
        <dd>
          <StatusBadge status={page.status} />
        </dd>

        <dt className="font-medium text-zinc-500">Requested by</dt>
        <dd>{getTeamName(page.requestedByTeamId)}</dd>

        <dt className="font-medium text-zinc-500">Required teams</dt>
        <dd>
          <ul className="space-y-1">
            {teamStates.map(({ teamId, state }) => (
              <li key={teamId}>
                {getTeamName(teamId)}:{" "}
                <span className={`font-medium ${STATE_TEXT_COLOR[state]}`}>
                  {state}
                </span>
              </li>
            ))}
          </ul>
        </dd>

        <dt className="font-medium text-zinc-500">Can go live</dt>
        <dd className="font-medium">
          {readyToGoLive
            ? "Yes, all required teams have approved."
            : "No, waiting on approvals or rejected."}
        </dd>

        <dt className="font-medium text-zinc-500">Created</dt>
        <dd>{createdDate}</dd>
      </dl>
    </main>
  );
}
