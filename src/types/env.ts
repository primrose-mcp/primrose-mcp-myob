/**
 * Environment Bindings
 *
 * Type definitions for Cloudflare Worker environment variables and bindings.
 *
 * MULTI-TENANT ARCHITECTURE:
 * This server supports multiple tenants. Tenant-specific credentials (OAuth tokens,
 * API keys, etc.) are passed via request headers, NOT stored in wrangler secrets.
 * This allows a single server instance to serve multiple customers.
 *
 * MYOB Request Headers:
 * - X-MYOB-Access-Token: OAuth 2.0 access token (required)
 * - X-MYOB-API-Key: MYOB API key (required)
 * - X-MYOB-Company-File-ID: Company file GUID (required for most operations)
 * - X-MYOB-Company-File-Username: Username for company file access (optional)
 * - X-MYOB-Company-File-Password: Password for company file access (optional)
 */

// =============================================================================
// Tenant Credentials (parsed from request headers)
// =============================================================================

export interface TenantCredentials {
  /** OAuth 2.0 access token (from X-MYOB-Access-Token header) */
  accessToken: string;

  /** MYOB API key (from X-MYOB-API-Key header) */
  apiKey: string;

  /** Company file GUID (from X-MYOB-Company-File-ID header) */
  companyFileId?: string;

  /** Company file username (from X-MYOB-Company-File-Username header) */
  companyFileUsername?: string;

  /** Company file password (from X-MYOB-Company-File-Password header) */
  companyFilePassword?: string;
}

/**
 * Parse tenant credentials from request headers
 */
export function parseTenantCredentials(request: Request): TenantCredentials {
  const headers = request.headers;

  return {
    accessToken: headers.get('X-MYOB-Access-Token') || '',
    apiKey: headers.get('X-MYOB-API-Key') || '',
    companyFileId: headers.get('X-MYOB-Company-File-ID') || undefined,
    companyFileUsername: headers.get('X-MYOB-Company-File-Username') || undefined,
    companyFilePassword: headers.get('X-MYOB-Company-File-Password') || undefined,
  };
}

/**
 * Validate that required credentials are present
 */
export function validateCredentials(credentials: TenantCredentials): void {
  if (!credentials.accessToken) {
    throw new Error('Missing X-MYOB-Access-Token header. OAuth 2.0 access token is required.');
  }
  if (!credentials.apiKey) {
    throw new Error('Missing X-MYOB-API-Key header. MYOB API key is required.');
  }
}

// =============================================================================
// Environment Configuration (from wrangler.jsonc vars and bindings)
// =============================================================================

export interface Env {
  // ===========================================================================
  // Environment Variables (from wrangler.jsonc vars)
  // ===========================================================================

  /** Maximum character limit for responses */
  CHARACTER_LIMIT: string;

  /** Default page size for list operations */
  DEFAULT_PAGE_SIZE: string;

  /** Maximum page size allowed */
  MAX_PAGE_SIZE: string;

  // ===========================================================================
  // Bindings
  // ===========================================================================

  /** KV namespace for OAuth token storage */
  OAUTH_KV?: KVNamespace;

  /** Durable Object namespace for MCP sessions */
  MCP_SESSIONS?: DurableObjectNamespace;

  /** Cloudflare AI binding (optional) */
  AI?: Ai;
}

// ===========================================================================
// Helper Functions
// ===========================================================================

/**
 * Get a numeric environment value with a default
 */
export function getEnvNumber(env: Env, key: keyof Env, defaultValue: number): number {
  const value = env[key];
  if (typeof value === 'string') {
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? defaultValue : parsed;
  }
  return defaultValue;
}

/**
 * Get the character limit from environment
 */
export function getCharacterLimit(env: Env): number {
  return getEnvNumber(env, 'CHARACTER_LIMIT', 50000);
}

/**
 * Get the default page size from environment
 */
export function getDefaultPageSize(env: Env): number {
  return getEnvNumber(env, 'DEFAULT_PAGE_SIZE', 20);
}

/**
 * Get the maximum page size from environment
 */
export function getMaxPageSize(env: Env): number {
  return getEnvNumber(env, 'MAX_PAGE_SIZE', 100);
}
