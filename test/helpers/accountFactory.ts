import { Gender, NewAccount } from "../types/registration";

export function buildNewAccount(overrides: Partial<NewAccount> = {}): NewAccount {
    const stamp = Date.now();
    const rnd = Math.floor(Math.random() * 1_000_000);

    return {
        gender: Gender.Male,
        firstName: 'Test',
        lastName: `User${stamp}`,
        email: `qa_${stamp}_${rnd}@example.com`,
        password: 'Secret1!',
        ...overrides,
    };
}
