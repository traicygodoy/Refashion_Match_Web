export const NotificationType = {
  MATCH: 'MATCH',
  MESSAGE: 'MESSAGE',
  PROJECT_STATUS: 'PROJECT_STATUS',
  GREEN_POINT: 'GREEN_POINT',
  SYSTEM: 'SYSTEM',
} as const;

export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
