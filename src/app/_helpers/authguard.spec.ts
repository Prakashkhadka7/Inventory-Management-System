import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { AccountService } from '../services/account.service';
import { AuthGuard } from './authguard';

describe('AuthGuard', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = { url: '/stockitems' } as RouterStateSnapshot;

  const createGuard = (user: unknown) => {
    // A navigation that never settles, so the guard's page reload doesn't run in jsdom.
    const router = { navigate: jest.fn(() => new Promise<boolean>(() => {})) };
    const accountService = { userValue: user } as AccountService;
    return { guard: new AuthGuard(router as unknown as Router, accountService), router };
  };

  it('lets a logged-in user open a protected page', () => {
    const { guard, router } = createGuard({ token: 'abc' });

    expect(guard.canActivate(route, state)).toBe(true);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('sends a logged-out user to /login and remembers where they were going', () => {
    const { guard, router } = createGuard(null);

    expect(guard.canActivate(route, state)).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { returnUrl: '/stockitems' },
    });
  });
});
