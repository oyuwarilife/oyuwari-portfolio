export interface Profile {
  name: string
  role: string
  summary: string
  location: string
  email: string
  phone: string
  availability: string
  social: {
    website: string
    x: string
    linkedin: string
  }
}

export interface SEO {
  title: string
  description: string
}

export interface KPI {
  label: string
  value: string
}

export interface TrustLogo {
  name: string
  logo: string
  url: string
}

export interface Service {
  title: string
  problem: string
  solution: string
  outcome: string
  items: string[]
}

export interface Case {
  title: string
  context: string
  actions: string[]
  result: string
}

export interface About {
  bio: string
  process: string[]
  certs: string[]
}

export interface Testimonial {
  quote: string
  author: string
  role: string
}

export interface Contact {
  recipientEmail: string
  googleFormUrl: string
  privacyNote: string
}

export interface SiteData {
  profile: Profile
  seo: SEO
  kpis: KPI[]
  trustLogos: TrustLogo[]
  services: Service[]
  cases: Case[]
  about: About
  stack: string[]
  testimonials: Testimonial[]
  contact: Contact
}

export const siteData: SiteData = {
  profile: {
    name: "おゆわり",
    role: "オンライン秘書（バーチャルアシスタント）",
    summary:
      "経営者・スタートアップの右腕として、スケジュール/メール/資料/会議運営/リサーチを一気通貫で支援いたします。秘密保持と迅速なレスポンスを徹底します。",
    location: "東京",
    email: "example@example.com",
    phone: "080-0000-1234",
    availability: "平日 9:00–18:00（JST）※時間外は応相談",
    social: { website: "", x: "", linkedin: "" },
  },
  seo: {
    title: "オンライン秘書｜即レス・秘密保持・再現性のある運用で生産性最大化",
    description:
      "日本企業向けオンライン秘書。日程調整、メール一次対応、議事録/資料、カスタマーサポート、請求/経費まで、即レスと秘匿性を徹底した伴走支援。まずはお問い合わせください。",
  },
  kpis: [
    { label: "平均一次返信", value: "15分以内" },
    { label: "会議設定成功率", value: "98%" },
    { label: "納期遵守率", value: "100%" },
  ],
  trustLogos: [
    { name: "中小企業", logo: "", url: "" },
    { name: "スタートアップ", logo: "", url: "" },
    { name: "上場子会社", logo: "", url: "" },
  ],
  services: [
    {
      title: "スケジュール調整・アポ取得",
      problem: "日程調整に時間を取られて本業に集中できない",
      solution: "カレンダー/候補提示/会議室手配/招待送付まで代行",
      outcome: "調整工数を大幅圧縮。取りこぼしゼロへ",
      items: ["Google/Microsoft 連携", "タイムゾーン配慮", "議題収集"],
    },
    {
      title: "メール・チャット一次対応",
      problem: "問い合わせが増え、返信遅延や漏れが発生",
      solution: "返信テンプレ/優先度分類/エスカレーション設計",
      outcome: "顧客対応SLAを安定。満足度向上",
      items: ["テンプレ整備", "FAQ整備", "週次レポート"],
    },
    {
      title: "会議運営（議事録/資料）",
      problem: "会議の準備・記録が属人化",
      solution: "アジェンダ設計→議事録/決定事項→タスク管理へ接続",
      outcome: "会議の質と実行速度が向上",
      items: ["Zoom/Meet 運営", "録画/書き起こし", "配布資料作成"],
    },
    {
      title: "営業/バックオフィス支援",
      problem: "見積/契約/請求/経費の事務が負担",
      solution: "雛形整備とフローの標準化、期日管理",
      outcome: "差し戻し減少・リードタイム短縮",
      items: ["見積/請求書発行", "経費精算取りまとめ", "台帳更新"],
    },
    {
      title: "リサーチ・資料作成",
      problem: "社内外の情報収集と整理に時間がかかる",
      solution: "要件を定義し、一次情報に基づき構造化して納品",
      outcome: "意思決定の速度と精度を向上",
      items: ["市場/競合リサーチ", "提案資料/報告書", "要約/校正"],
    },
  ],
  cases: [
    {
      title: "役員のアポイント運用最適化",
      context: "週20件以上の外部アポで調整が混乱",
      actions: ["テンプレ導入", "候補提示の標準化", "会議室/オンライン設定の自動化"],
      result: "調整に要する時間を **70%削減**、ドタキャン率を **-40%**",
    },
    {
      title: "問い合わせ一次対応のSLA安定化",
      context: "顧客メールの返信遅延が増加",
      actions: ["優先度分類", "テンプレ整備", "日次レビュー"],
      result: "平均一次返信 **2時間→15分**、満足度アンケート **+12pt**",
    },
    {
      title: "会議運営の生産性向上",
      context: "議事録/タスクが散在し、宿題の失念が発生",
      actions: ["アジェンダ雛形", "議事録テンプレ", "タスク起票連携"],
      result: "決定事項の実行率 **+25%**、会議時間 **-20%**",
    },
  ],
  about: {
    bio: "オンライン秘書として3年以上。秘密保持と即時性、再現性の高い運用設計を強みに、経営者の生産性最大化を支援いたします。",
    process: ["ヒアリング", "ToDo/権限設計", "運用開始", "定着化・改善", "レポート"],
    certs: ["秘書検定2級", "個人情報保護士"],
  },
  stack: ["Google Workspace", "Microsoft 365", "Notion", "Slack/Teams", "Zoom/Meet", "GAS/Zapier（軽微な自動化）"],
  testimonials: [
    {
      quote: "返信品質と速度が安定し、商談化率が上がりました。安心して任せられます。",
      author: "代表取締役",
      role: "SaaS企業",
    },
    { quote: "会議運営と資料作成の標準化で、社内の動きが早くなりました。", author: "事業部長", role: "小売系" },
  ],
  contact: {
    recipientEmail: "example@example.com",
    googleFormUrl: "https://docs.google.com/forms/u/0/",
    privacyNote: "送信内容は業務連絡の目的でのみ利用します。",
  },
}
