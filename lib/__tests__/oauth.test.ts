import { vi, describe, it, expect } from 'vitest';
import { addOauthToAccountConfig, getOauthManager } from '../oauth.js';

vi.mock('../../config');
vi.mock('../logger');
vi.mock('../../errors');
vi.mock('../../models/OAuth2Manager');

import {
  addConfigAccount,
  getConfigAccountIfExists,
  updateConfigAccount,
} from '../../config/index.js';
import * as OAuth2ManagerModule from '../../models/OAuth2Manager.js';
import { ENVIRONMENTS } from '../../constants/environments.js';
import { AUTH_METHODS } from '../../constants/auth.js';
import { logger } from '../logger.js';
import { HubSpotConfigAccount } from '../../types/Accounts.js';

const UnmockedOAuth2Manager = await vi.importActual<typeof OAuth2ManagerModule>(
  '../../models/OAuth2Manager'
);
const OAuth2Manager = UnmockedOAuth2Manager.OAuth2Manager;

const OAuth2ManagerMock = vi.spyOn(OAuth2ManagerModule, 'OAuth2Manager');

describe('lib/oauth', () => {
  const accountId = 123;
  const account: HubSpotConfigAccount = {
    name: 'my-account',
    accountId,
    env: ENVIRONMENTS.QA,
    authType: AUTH_METHODS.oauth.value,
    auth: {
      clientId: 'my-client-id',
      clientSecret: "shhhh, it's a secret",
      scopes: [],
      tokenInfo: {},
    },
  };

  describe('getOauthManager', () => {
    it('should create a OAuth2Manager for accounts that are not cached', () => {
      getOauthManager(account);
      expect(OAuth2ManagerMock).toHaveBeenCalledTimes(1);
      expect(OAuth2ManagerMock).toHaveBeenCalledWith(
        account,
        expect.any(Function)
      );
    });

    it('should use the cached OAuth2Manager if it exists', () => {
      getOauthManager(account);
      expect(OAuth2ManagerMock).not.toHaveBeenCalled();
    });

    vi.clearAllMocks();
  });

  describe('addOauthToAccountConfig', () => {
    it('should update the config when the account already exists', () => {
      vi.mocked(getConfigAccountIfExists).mockReturnValue(account);
      const oauthManager = new OAuth2Manager(account, () => null);

      addOauthToAccountConfig(oauthManager);

      expect(updateConfigAccount).toHaveBeenCalledTimes(1);
      expect(updateConfigAccount).toHaveBeenCalledWith(account);
      expect(addConfigAccount).not.toHaveBeenCalled();
    });

    it('should add the account when it does not already exist', () => {
      vi.mocked(getConfigAccountIfExists).mockReturnValue(undefined);
      const oauthManager = new OAuth2Manager(account, () => null);

      addOauthToAccountConfig(oauthManager);

      expect(addConfigAccount).toHaveBeenCalledTimes(1);
      expect(addConfigAccount).toHaveBeenCalledWith(account);
      expect(updateConfigAccount).not.toHaveBeenCalled();
    });

    it('should log messages letting the user know the status of the operation', () => {
      vi.mocked(getConfigAccountIfExists).mockReturnValue(account);

      addOauthToAccountConfig(new OAuth2Manager(account));

      expect(logger.log).toHaveBeenCalledTimes(1);
      expect(logger.log).toHaveBeenCalledWith('Updating configuration');
      expect(logger.success).toHaveBeenCalledTimes(1);
      expect(logger.success).toHaveBeenCalledWith('Configuration updated');
    });
  });
});
