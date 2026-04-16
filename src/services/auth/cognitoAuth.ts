/**
 * Cognito Authentication Service
 * Manages JWT retrieval, refresh, and session lifecycle.
 * Wire in your Cognito User Pool / Amplify config here.
 */

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

export interface CognitoConfig {
  userPoolId: string;
  clientId: string;
  region: string;
}

/** Store config at app init. */
let config: CognitoConfig | null = null;
export function initCognito(c: CognitoConfig): void { config = c; }

/** Get current valid JWT. Returns null if not authenticated. */
export async function getAccessToken(): Promise<string | null> {
  if (cachedToken && Date.now() < tokenExpiry - 60_000) {
    return cachedToken;
  }
  // TODO: Replace with real Cognito/Amplify token refresh.
  // e.g. const session = await Auth.currentSession();
  //      cachedToken = session.getAccessToken().getJwtToken();
  //      tokenExpiry = session.getAccessToken().getExpiration() * 1000;
  return cachedToken;
}

/** Called after successful Cognito login. */
export function setTokens(accessToken: string, expiresInSeconds: number): void {
  cachedToken = accessToken;
  tokenExpiry = Date.now() + expiresInSeconds * 1000;
}

/** Clear tokens on logout. */
export function clearTokens(): void {
  cachedToken = null;
  tokenExpiry = 0;
}

/** Check if session is valid. */
export function isSessionValid(): boolean {
  return !!cachedToken && Date.now() < tokenExpiry;
}
