export const en = {
  settings: "Antigravity sign-in settings",
  public: "Anyone can retrieve both values without signing in. Use credentials for a desktop OAuth client. Clear both fields to disable new sign-ins.",
  clientId: "OAuth client ID",
  clientSecret: "OAuth client secret",
  loadFailed: "Couldn’t load the sign-in settings. Try again.",
  saveFailed: "Couldn’t save the sign-in settings. Reload and try again.",
} as const;

export const zh = {
  settings: "Antigravity 登录设置",
  public: "任何人都可以免登录获取这两项配置。请使用桌面应用的 OAuth 凭据。清空两项并保存后，将暂停新的登录。",
  clientId: "OAuth 客户端 ID",
  clientSecret: "OAuth 客户端密钥",
  loadFailed: "暂时无法加载登录设置，请重试。",
  saveFailed: "未能保存登录设置，请重新加载后重试。",
} as const;
