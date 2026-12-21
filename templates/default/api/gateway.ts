// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createSperaxPluginGateway } from '@sperax/chat-plugins-gateway';

export const config = {
  runtime: 'edge',
};

// The gateway handles routing requests to your plugin APIs
// This is only needed for local development
// In production, requests go directly to your API endpoints
export default createSperaxPluginGateway();
