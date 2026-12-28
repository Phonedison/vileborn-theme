export interface ThemeHost {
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
  once(event: string, callback: () => void): void;
}
