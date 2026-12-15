import { vi, describe, it, expect, afterEach } from 'vitest';
import { http } from '../../http/unauthed.js';
import { getConfigAccountEnvironment } from '../../config/index.js';
import { fetchFireAlarms } from '../fireAlarm.js';
import { FIREALARM_GET_ALARMS_PATH } from '../../constants/endpoints.js';
import { ENVIRONMENTS } from '../../constants/environments.js';
import { FetchFireAlarmsResponse } from '../../types/FireAlarm.js';
import { mockAxiosResponse } from '../../lib/__tests__/__utils__/mockAxiosResponse.js';

vi.mock('../../http/unauthed');
vi.mock('../../config');

const httpPostMock = vi.mocked(http.post);
const getConfigAccountEnvironmentMock = vi.mocked(getConfigAccountEnvironment);

const accountId = 123;

const baseAlarm = {
  id: 409509,
  title: 'Known issues with project upload',
  message: 'Please update to the latest CLI version.',
  severity: 'MAINTENANCE',
  createdAt: 1752251007477,
};

function mockChirpResponse(alarms: FetchFireAlarmsResponse['data']['alarms']) {
  return mockAxiosResponse({
    type: 'data',
    data: { alarms },
    correlationId: 'test-correlation-id',
  });
}

describe('api/fireAlarm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchFireAlarms', () => {
    it('posts the app name to the CHIRP getAlarms endpoint in the account env', async () => {
      getConfigAccountEnvironmentMock.mockReturnValue(ENVIRONMENTS.QA);
      httpPostMock.mockResolvedValue(mockChirpResponse([]));

      await fetchFireAlarms(accountId);

      expect(getConfigAccountEnvironmentMock).toHaveBeenCalledWith(accountId);
      expect(httpPostMock).toHaveBeenCalledTimes(1);
      expect(httpPostMock).toHaveBeenCalledWith({
        env: ENVIRONMENTS.QA,
        url: FIREALARM_GET_ALARMS_PATH,
        data: { appName: 'hubspot-cli' },
      });
    });

    it('returns the alarms unwrapped from the CHIRP response', async () => {
      getConfigAccountEnvironmentMock.mockReturnValue(ENVIRONMENTS.PROD);
      const alarm = {
        ...baseAlarm,
        urlRegexPattern: '=7.5.3',
        querySelector: 'project upload',
      };
      httpPostMock.mockResolvedValue(mockChirpResponse([alarm]));

      const response = await fetchFireAlarms(accountId);

      expect(response.status).toBe(200);
      expect(response.data).toEqual([alarm]);
    });

    it('sets absent urlRegexPattern and querySelector to null', async () => {
      getConfigAccountEnvironmentMock.mockReturnValue(ENVIRONMENTS.PROD);
      httpPostMock.mockResolvedValue(mockChirpResponse([baseAlarm]));

      const { data } = await fetchFireAlarms(accountId);

      expect(data).toEqual([
        { ...baseAlarm, urlRegexPattern: null, querySelector: null },
      ]);
    });

    it('rejects when the request fails', async () => {
      getConfigAccountEnvironmentMock.mockReturnValue(ENVIRONMENTS.PROD);
      httpPostMock.mockRejectedValue(new Error('Request failed'));

      await expect(fetchFireAlarms(accountId)).rejects.toThrow(
        'Request failed'
      );
    });

    it('rejects when the account is not in the config', async () => {
      getConfigAccountEnvironmentMock.mockImplementation(() => {
        throw new Error('Account not found');
      });

      await expect(fetchFireAlarms(accountId)).rejects.toThrow(
        'Account not found'
      );
      expect(httpPostMock).not.toHaveBeenCalled();
    });
  });
});
