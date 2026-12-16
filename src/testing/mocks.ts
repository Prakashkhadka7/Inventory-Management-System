import { PublicService } from 'src/app/services/public.service';

/** A PublicService stand-in, so tests don't open real Ionic alerts or loaders. */
export const createPublicServiceMock = () =>
  ({
    isLoggedIn: false,
    presentAlert: jest.fn(),
    loadingPresent: jest.fn(),
    dismiss: jest.fn(),
  } as unknown as jest.Mocked<PublicService>);

export const testUser = { id: '1', name: 'Test User', password: '', token: 'test-token' };
