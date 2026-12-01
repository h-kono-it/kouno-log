/**
 * 日付の表示・グルーピングは必ずJST基準で行う。
 *
 * ビルドは GitHub Actions、実行は Cloudflare Workers で、どちらもTZがUTC。
 * `toLocaleDateString('ja-JP')` のようにTZを省くと実行環境（＝UTC）で解釈され、
 * JSTの朝に公開した記事が前日扱いになる（note/Qiitaの 07:00 JST 公開記事が
 * 22:00Z なので1日前にズレた実例あり）。手元のMacはJSTなので dev では再現せず、
 * 本番だけ日付が違うという厄介な出方をする。
 */
const TIME_ZONE = 'Asia/Tokyo';

/** 記事の公開日を「2026/12/1」形式（JST）で返す */
export function formatDateJST(date: Date): string {
  return date.toLocaleDateString('ja-JP', { timeZone: TIME_ZONE });
}

/** アーカイブのグルーピング用に、JSTでの年と月（1-12）を返す */
export function getYearMonthJST(date: Date): { year: number; month: number } {
  // sv-SE は YYYY-MM-DD 形式で返るので、そのまま分解できる
  const [year, month] = date
    .toLocaleDateString('sv-SE', { timeZone: TIME_ZONE })
    .split('-')
    .map(Number);
  return { year, month };
}
