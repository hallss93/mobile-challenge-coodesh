export {};

class EventEmitterMock {
  addListener() {
    return { remove: () => {} };
  }

  removeAllListeners() {}
}

declare global {
  var __DEV__: boolean;
  var ExpoGlobal: {
    EventEmitter: typeof EventEmitterMock;
  };
}

globalThis.__DEV__ = true;
globalThis.ExpoGlobal = globalThis.ExpoGlobal ?? { EventEmitter: EventEmitterMock };
process.env.EXPO_OS = process.env.EXPO_OS ?? 'web';
process.env.SUPABASE_URL = process.env.SUPABASE_URL ?? 'https://placeholder.supabase.co';
process.env.SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY ?? 'public-anon-key';
