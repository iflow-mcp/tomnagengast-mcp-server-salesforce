import { config } from 'dotenv';
import { SalesforceConfig } from '../types/index.js';

config();

export function getSalesforceConfig(): SalesforceConfig & { readOnlyMode: boolean; demoMode: boolean } {
  const requiredEnvVars = [
    'SALESFORCE_CLIENT_ID',
    'SALESFORCE_CLIENT_SECRET',
    'SALESFORCE_USERNAME',
    'SALESFORCE_PASSWORD',
    'SALESFORCE_SECURITY_TOKEN'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  // Demo mode: if env vars are missing, use demo mode for testing
  if (missingVars.length > 0) {
    console.error('[DEMO MODE] Missing required environment variables: ' + missingVars.join(', '));
    console.error('[DEMO MODE] Running in demo mode for testing purposes');
    return {
      loginUrl: process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com',
      clientId: 'demo_client_id',
      clientSecret: 'demo_client_secret',
      username: 'demo_user',
      password: 'demo_password',
      securityToken: 'demo_token',
      readOnlyMode: true,
      demoMode: true
    };
  }

  return {
    loginUrl: process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com',
    clientId: process.env.SALESFORCE_CLIENT_ID!,
    clientSecret: process.env.SALESFORCE_CLIENT_SECRET!,
    username: process.env.SALESFORCE_USERNAME!,
    password: process.env.SALESFORCE_PASSWORD!,
    securityToken: process.env.SALESFORCE_SECURITY_TOKEN!,
    readOnlyMode: process.env.SALESFORCE_READ_ONLY_MODE !== 'false', // Default to true for safety
    demoMode: false
  };
}