import { test as base } from '@playwright/test';
import { App } from '../pages/App';

type Fixtures = {
    app: App;
};

export const test = base.extend<Fixtures>({
    app: async ({ page }, use) => {
        await use(new App(page));
    },
});

export { expect } from '@playwright/test';
