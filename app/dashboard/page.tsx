import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import { getTeamName, pages } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Dashboard</h1>

      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-300 dark:border-zinc-700">
            <th className="py-2 pr-4">Title</th>
            <th className="py-2 pr-4">URL</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2">Requested by</th>
          </tr>
        </thead>
        <tbody>
          {pages.map((page) => (
            <tr
              key={page.id}
              className="border-b border-zinc-200 dark:border-zinc-800"
            >
              <td className="py-2 pr-4">
                <Link
                  href={`/dashboard/${page.id}`}
                  className="font-medium hover:underline"
                >
                  {page.title}
                </Link>
              </td>
              <td className="py-2 pr-4">
                <a href={page.url} className="underline">
                  {page.url}
                </a>
              </td>
              <td className="py-2 pr-4">
                <StatusBadge status={page.status} />
              </td>
              <td className="py-2">{getTeamName(page.requestedByTeamId)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
