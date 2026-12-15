export const LOCALDEVAUTH_API_AUTH_PATH = 'localdevauth/v1/auth';
export const LOCALDEVAUTH_ACCESS_TOKEN_PATH = `${LOCALDEVAUTH_API_AUTH_PATH}/refresh`;

/**
 * @deprecated Use FIREALARM_GET_ALARMS_PATH instead
 */
export const FIREALARM_API_AUTH_PATH = 'firealarm/v4/alarm';
export const FIREALARM_GET_ALARMS_PATH =
  'chirp-frontend-external/v1/gateway/com.hubspot.firealarm.rpc.alarms.FireAlarmReadRpc/getAlarms';

export const FILE_MAPPER_API_PATH = 'content/filemapper/v1';
export const CMS_CLI_USAGE_PATH = `${FILE_MAPPER_API_PATH}/cms-cli-usage`;
export const VSCODE_USAGE_PATH = `${FILE_MAPPER_API_PATH}/vscode-extension-usage`;
