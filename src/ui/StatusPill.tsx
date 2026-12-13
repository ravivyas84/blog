import type { ProjectStatus } from '../lib/site-profile';

type StatusPillProps = {
  status: ProjectStatus;
};

const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Active',
  wip: 'WIP',
  'on-hold': 'On Hold',
  shutdown: 'Shutdown',
};

export function StatusPill({ status }: StatusPillProps) {
  return <span className={`status-pill status-pill--${status}`}>{STATUS_LABELS[status]}</span>;
}
