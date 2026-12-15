import { http } from '../http/unauthed.js';
import { getConfigAccountEnvironment } from '../config/index.js';
import { FIREALARM_GET_ALARMS_PATH } from '../constants/endpoints.js';
import { FetchFireAlarmsResponse, FireAlarm } from '../types/FireAlarm.js';
import { HubSpotPromise } from '../types/Http.js';

export async function fetchFireAlarms(
  accountId: number
): HubSpotPromise<Array<FireAlarm>> {
  const response = await http.post<FetchFireAlarmsResponse>({
    env: getConfigAccountEnvironment(accountId),
    url: FIREALARM_GET_ALARMS_PATH,
    data: { appName: 'hubspot-cli' },
  });

  const fireAlarms = response.data.data.alarms.map(alarm => ({
    ...alarm,
    urlRegexPattern: alarm.urlRegexPattern ?? null,
    querySelector: alarm.querySelector ?? null,
  }));

  return { ...response, data: fireAlarms };
}
