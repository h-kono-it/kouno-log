export type EventRole = '参加' | '登壇' | 'スタッフ' | 'コアスタッフ' | 'サークル参加' | '主催';

export interface Event {
  name: string;
  date: string; // "YYYY-MM-DD"
  role: EventRole;
  url?: string;
  slideUrl?: string;
}

export const events: Event[] = [
  { name: '東葛.dev in 柏 登壇応援交流会【第15回】', date: '2027-01-23', role: '主催', url: 'https://toukatsu.connpass.com/event/414707/' },
  { name: '東葛.dev in 柏 年末交流会【第14回】', date: '2026-12-26', role: '主催', url: 'https://toukatsu.connpass.com/event/414702/' },
  { name: 'TechTAMA 2026 Conference', date: '2026-12-13', role: '登壇', url: 'https://tamadev.jp/events/20261213/', slideUrl: 'https://www.docswell.com/s/hk_it7/KX2RWM-2026-12-12-techtama' },
  { name: '技術書典21 オフライン', date: '2026-11-23', role: 'サークル参加', url: 'https://techbookfest.org/event/tbf21' },
  { name: 'JAWS-UG千葉支部 x 東葛.dev コラボLT大会', date: '2026-11-15', role: '主催', url: 'https://jawsug-chiba.connpass.com/event/406553/' },
  { name: 'KomeKaigi 2026', date: '2026-10-31', role: '登壇', url: 'https://komekaigi.dev/' },
  { name: 'Kaigi on Rails 2026', date: '2026-10-16', role: '参加', url: 'https://kaigionrails.org/2026/' },
  { name: '東葛.dev in 柏 交流会【第13回】', date: '2026-10-09', role: '主催', url: 'https://toukatsu.connpass.com/event/405845/' },
  { name: '武蔵野線.dev クロスコミュニティ交流会 vol.1', date: '2026-09-23', role: '主催', url: 'https://musashino-line.connpass.com/event/401818/' },
  { name: '第十四回技術書同人誌博覧会', date: '2026-09-13', role: 'スタッフ', url: 'https://gishohaku.connpass.com/event/393530/' },
  { name: '大Funabashi.dev', date: '2026-09-12', role: '登壇', url: 'https://funabashidev.connpass.com/event/398253/' },
  { name: '書籍交換会 with 東葛.dev【第1回】', date: '2026-08-01', role: '主催', url: 'https://toukatsu.connpass.com/event/400075/' },
  { name: '東葛.dev in 柏 交流会【第12回】', date: '2026-07-04', role: '主催', url: 'https://toukatsu.connpass.com/event/394079/' },
  { name: 'きのこカンファレンス 2026', date: '2026-06-28', role: 'コアスタッフ', url: 'https://kinoko-conf.dev/index.html' },
  { name: 'JJUG CCC 2026 Spring', date: '2026-05-30', role: '登壇', url: 'https://ccc2026spring.java-users.jp/', slideUrl: 'https://www.docswell.com/s/hk_it7/Z8NMQ1-2026-05-30-075434' },
  { name: '【エンジニアLTイベント】個人開発LT祭 2026年(神田開催)', date: '2026-05-22', role: '登壇', url: 'https://yumenosora.connpass.com/event/390878/', slideUrl: 'https://h-kono-it.github.io/personal_project-slide' },
  { name: '東葛.dev in 野田 交流会【第11回】', date: '2026-05-16', role: '主催', url: 'https://toukatsu.connpass.com/event/388936/' },
  { name: '第十三回技術書同人誌博覧会', date: '2026-05-10', role: 'サークル参加', url: 'https://gishohaku.connpass.com/event/372013/' },
  { name: 'コミュニティ・勉強会の作り方', date: '2026-04-27', role: '登壇', url: 'https://kaitou.connpass.com/event/383669/', slideUrl: 'https://www.docswell.com/s/hk_it7/5WRX7X-2026-04-27-community-ganbaranai' },
  { name: 'おすすめの技術同人誌を紹介LT会', date: '2026-04-15', role: '登壇', url: 'https://yumenosora.connpass.com/event/388043/' },
  { name: '技術書典20 オフライン', date: '2026-04-12', role: 'サークル参加', url: 'https://techbookfest.org/event/tbf20' },
  { name: '劇場版エンジニアニメ 2026', date: '2026-04-11', role: 'コアスタッフ', url: 'https://engineers-anime.connpass.com/event/375981/' },
  { name: 'toranoana.deno #24', date: '2026-03-11', role: '登壇', url: 'https://yumenosora.connpass.com/event/383916/', slideUrl: 'https://www.docswell.com/s/hk_it7/5WREYJ-deno-deploy-error' },
  { name: 'アウトプットカンファレンス', date: '2026-04-04', role: '登壇', url: 'https://onestop-output.dev/', slideUrl: 'https://www.docswell.com/s/hk_it7/ZE1XX8-2026-04-04-113336' },
  { name: 'EMConf JP 2026', date: '2026-03-04', role: '参加', url: 'https://2026.emconf.jp/' },
  { name: 'Warm-up Party by EM Oasis', date: '2026-02-10', role: '登壇', url: 'https://emoasis.connpass.com/event/380833/', slideUrl: 'https://www.docswell.com/s/hk_it7/5WM9D1-2026-02-10-emoasis' },
  { name: 'BuriKaigi 2026', date: '2026-01-10', role: '登壇', url: 'https://burikaigi.dev/', slideUrl: 'https://www.docswell.com/s/hk_it7/KLVM77-enum-burikaigi' },
  { name: 'Kaigi on Rails 2025', date: '2025-09-27', role: '登壇', url: 'https://kaigionrails.org/2025/', slideUrl: 'https://www.docswell.com/s/hk_it7/ZWMNJR-orm-kaigi-on-rails' },
  { name: 'プロダクトエンジニアのお仕事', date: '2025-09-25', role: '登壇', url: 'https://nota.connpass.com/event/366420/', slideUrl: 'https://www.docswell.com/s/hk_it7/KDWVYW-pde_crosstalk_fan_product' },
  { name: '大吉祥寺.pm 2025', date: '2025-09-06', role: '登壇', url: 'https://fortee.jp/dai-kichijojipm-2025', slideUrl: 'https://www.docswell.com/s/hk_it7/Z446WL-community-toukatsu-dev' },
  { name: '劇場版エンジニアニメ 2025', date: '2025-08-10', role: '登壇', url: 'https://engineers-anime-2025-lp.pages.dev/', slideUrl: 'https://www.docswell.com/s/hk_it7/5EYWQ8-2025-08-10-anime?ref=rss' },
  { name: 'BuriKaigi 2025', date: '2025-01-31', role: '登壇', url: 'https://burikaigi.dev/2025', slideUrl: 'https://www.docswell.com/s/hk_it7/ZR2YX4-2025-02-01-030120' },
  { name: 'JJUG CCC 2024 Spring', date: '2024-06-16', role: '登壇', url: 'https://ccc2024spring.java-users.jp/', slideUrl: 'https://www.docswell.com/s/hk_it7/ZENPR1-2024-06-16-111139' },
];
