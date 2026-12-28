export interface ThemeHost {
  i18n?: { localize(key: string): string };
  system?: { id?: string };
  settings?: {
    register(
      namespace: string,
      key: string,
      config: {
        name: string;
        hint: string;
        scope: "client";
        config: boolean;
        type: BooleanConstructor;
        default: boolean;
        onChange: (value: boolean) => void;
      },
    ): void;
    get(namespace: string, key: string): unknown;
  };
}

export interface HookHost {
  on(
    event: string,
    callback: (application: object, element: HTMLElement) => void,
  ): void;

  once(event: string, callback: () => void): void;
}
