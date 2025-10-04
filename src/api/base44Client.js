import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68c3c0897b5c72e28f3e957c", 
  requiresAuth: true // Ensure authentication is required for all operations
});
