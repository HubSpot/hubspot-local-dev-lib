import { http } from '../../http/index.js';
import { vi, type MockedFunction } from 'vitest';
import { createV2Sandbox } from '../sandboxHubs.js';
import { SANDBOX_TIMEOUT } from '../../constants/api.js';

vi.mock('../../http');

const httpPostMock = http.post as MockedFunction<typeof http.post>;

describe('api/sandboxHubs', () => {
  const accountId = 123;
  const SANDBOX_API_PATH_V2 = 'sandbox-hubs/v2';

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('createV2Sandbox', () => {
    it('should post only base fields when no record sync args are provided', async () => {
      await createV2Sandbox(accountId, 'My sandbox', 'DEVELOPER', false);
      expect(httpPostMock).toHaveBeenCalledTimes(1);
      expect(httpPostMock).toHaveBeenCalledWith(accountId, {
        url: `${SANDBOX_API_PATH_V2}/sandboxes`,
        data: {
          name: 'My sandbox',
          type: 'DEVELOPER',
          syncObjectRecords: false,
        },
        timeout: SANDBOX_TIMEOUT,
      });
    });

    it('should include useCases when provided', async () => {
      await createV2Sandbox(accountId, 'My sandbox', 'STANDARD', true, [
        'TESTING_INTEGRATIONS',
      ]);
      expect(httpPostMock).toHaveBeenCalledTimes(1);
      expect(httpPostMock).toHaveBeenCalledWith(accountId, {
        url: `${SANDBOX_API_PATH_V2}/sandboxes`,
        data: {
          name: 'My sandbox',
          type: 'STANDARD',
          syncObjectRecords: true,
          useCases: ['TESTING_INTEGRATIONS'],
        },
        timeout: SANDBOX_TIMEOUT,
      });
    });

    it('should include the record sync args when provided', async () => {
      await createV2Sandbox(
        accountId,
        'My sandbox',
        'STANDARD',
        true,
        ['TESTING_INTEGRATIONS'],
        {
          selectedObjectTypeId: '0-1',
          selectedRecordCount: 10000,
          includeAssociatedRecords: true,
        }
      );
      expect(httpPostMock).toHaveBeenCalledTimes(1);
      expect(httpPostMock).toHaveBeenCalledWith(accountId, {
        url: `${SANDBOX_API_PATH_V2}/sandboxes`,
        data: {
          name: 'My sandbox',
          type: 'STANDARD',
          syncObjectRecords: true,
          useCases: ['TESTING_INTEGRATIONS'],
          selectedObjectTypeId: '0-1',
          selectedRecordCount: 10000,
          includeAssociatedRecords: true,
        },
        timeout: SANDBOX_TIMEOUT,
      });
    });
  });
});
