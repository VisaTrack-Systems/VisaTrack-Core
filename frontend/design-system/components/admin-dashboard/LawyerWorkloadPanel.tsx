/** LawyerWorkloadPanel: Lists each lawyer in the organization with their active case count, busiest first. Rows are clickable when onSelectLawyer is provided. */

import type { AdminOperations } from '@/lib/api';

import { Badge, Card, CardHeader } from '../ui';

type Props = {
  workload: AdminOperations['lawyer_workload'];
  /** Called with the lawyer's full name when a row is clicked. */
  onSelectLawyer?: (lawyerName: string) => void;
};

export function LawyerWorkloadPanel({ workload, onSelectLawyer }: Props) {
  const sorted = [...workload].sort((a, b) => b.active_cases - a.active_cases);

  return (
    <Card className="overflow-hidden">
      <CardHeader title="Lawyer Workload" />
      <ul className="divide-y divide-gray-200">
        {sorted.length === 0 ? (
          <li className="px-5 py-4 text-sm text-gray-500">No active lawyers found.</li>
        ) : (
          sorted.map((lawyer) => {
            const rowContent = (
              <>
                <p className="truncate text-sm font-medium text-gray-900">{lawyer.full_name}</p>
                <Badge tone={lawyer.active_cases > 0 ? 'primary' : 'neutral'}>{lawyer.active_cases} active</Badge>
              </>
            );

            return (
              <li key={lawyer.lawyer_user_id}>
                {onSelectLawyer ? (
                  <button
                    type="button"
                    onClick={() => onSelectLawyer(lawyer.full_name)}
                    aria-label={`View case history for ${lawyer.full_name}`}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none"
                  >
                    {rowContent}
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3 px-5 py-3">{rowContent}</div>
                )}
              </li>
            );
          })
        )}
      </ul>
    </Card>
  );
}
