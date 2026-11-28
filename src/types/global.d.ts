export {};

declare global {
  interface Window {
    __hk_booted?: boolean;
    __TWEAKS__?: Record<string, unknown>;
    hkAI?: { complete?: (arg: unknown) => Promise<string> };
  }
}
