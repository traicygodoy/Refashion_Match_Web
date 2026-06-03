export const ProjectStatus = {
  PENDING_ACCEPTANCE: 'PENDING_ACCEPTANCE',
  ACCEPTED: 'ACCEPTED',
  IN_PROGRESS: 'IN_PROGRESS',
  PENDING_REVIEW: 'PENDING_REVIEW',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  DISPUTED: 'DISPUTED',
} as const;

export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus];

export const TERMINAL_STATUSES: ProjectStatus[] = [
  ProjectStatus.COMPLETED,
  ProjectStatus.CANCELLED,
];

export const VALID_TRANSITIONS: Record<ProjectStatus, ProjectStatus[]> = {
  [ProjectStatus.PENDING_ACCEPTANCE]: [
    ProjectStatus.ACCEPTED,
    ProjectStatus.CANCELLED,
  ],
  [ProjectStatus.ACCEPTED]: [
    ProjectStatus.IN_PROGRESS,
    ProjectStatus.CANCELLED,
  ],
  [ProjectStatus.IN_PROGRESS]: [
    ProjectStatus.PENDING_REVIEW,
    ProjectStatus.CANCELLED,
  ],
  [ProjectStatus.PENDING_REVIEW]: [
    ProjectStatus.COMPLETED,
    ProjectStatus.IN_PROGRESS,
    ProjectStatus.DISPUTED,
    ProjectStatus.CANCELLED,
  ],
  [ProjectStatus.COMPLETED]: [],
  [ProjectStatus.CANCELLED]: [],
  [ProjectStatus.DISPUTED]: [ProjectStatus.COMPLETED, ProjectStatus.CANCELLED],
};
