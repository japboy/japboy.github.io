interface ViteTypeOptions {
  strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
  readonly VITE_GRAVATAR_HASH: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
