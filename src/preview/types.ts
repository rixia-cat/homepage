export type RenderPreviewRequest = {
  version: 1;
  collection: "blog" | "scribble" | string;
  slugOrId: string;
  frontmatter: Record<string, unknown>;
  body: string;
  /** 相対パスアセット（例: ./img/sample.png）を解決するためのベース URL */
  assetBaseUrl?: string;
};

export type RenderPreviewResponse = {
  version: 1;
  /** スタイルシート（<style> / <link>）・フォント定義など <head> 内に挿入する HTML */
  headHtml: string;
  /** レンダリング済み本文・レイアウトの HTML */
  bodyHtml: string;
  bodyClass?: string;
  /** スキーマ検証や変換時の警告メッセージ */
  warnings?: string[];
};
