export type Credentials = {
    email: string;
    password: string;
};

function requiredEnv(name: string): string | undefined {
    return process.env[name]?.trim() || undefined;
}

export function getUserCredentials(): Credentials {
    const email = requiredEnv('E2E_USERNAME');
    const password = requiredEnv('E2E_PASSWORD');

    if (email && password) {
        return { email, password };
    }

    const allowDemo = requiredEnv('ALLOW_DEMO_CREDS') === 'true';
    if (allowDemo) {
        // known demo-only account (if your app provides one)
        return {
            email: 'qa_1765750483841_28602@example.com',
            password: 'Secret1!',
        };
    }

    throw new Error(
        'Missing login credentials. Set E2E_USERNAME and E2E_PASSWORD environment variables.'
    );
}