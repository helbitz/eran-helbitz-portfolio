/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Form endpoint (Formspree, Basin, serverless route). Set at build time. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
