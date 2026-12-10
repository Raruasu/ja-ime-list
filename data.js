// 日本語IMEまとめリスト - データ
// type: "ime" | "engine"（変換エンジン） | "framework" | "benchmark" | "dictionary" | "layout"（配列・入力方式） | "voice"（音声入力）
// platforms: "windows" | "macos" | "linux" | "android" | "ios"（辞書・ベンチマーク等は [] 可）
// license: "oss" | "free"（無料・非OSS） | "paid"（有料） | ""（該当なし。配列など）
// status: "active"（開発中） | "beta" | "maintenance"（保守） | "abandoned"（終了）
// ai: 変換・予測にAI/ニューラルモデルを使う / live: ライブ変換あり
// developer: 開発者・開発元（任意） / checked: "YYYY-MM" 最終確認年月（任意）

const IME_DATA = [
  // --- IME ---
  { name: "Sweet IME", type: "ime", platforms: ["linux", "windows", "macos"], license: "oss", price: "無料", engine: "sweet-zenz", status: "active", ai: true, live: false, url: "https://github.com/frost-1256/sweet-ime", developer: "frost-1256", note: "AI変換（sweet-zenz）。fcitx5 / IBus / Windows / macOS対応" },
  { name: "Mozkey", type: "ime", platforms: ["windows", "macos"], license: "oss", price: "無料", engine: "Mozc + Zenz", status: "active", ai: true, live: true, url: "https://koyasi777.com/mozkey/", developer: "koyasi777", note: "Mozcベース。ライブ変換＋ローカルAI（Zenz）で文脈補正。Linux版は今後の目標（窓の杜 2026-11-13）" },
  { name: "Mozc", type: "ime", platforms: ["linux", "windows", "macos", "android"], license: "oss", price: "無料", engine: "Mozc", status: "active", ai: false, live: false, url: "https://github.com/google/mozc", developer: "Google", note: "Google日本語入力のOSS版。fcitx5 / IBus向けパッケージあり" },
  { name: "Google 日本語入力", type: "ime", platforms: ["windows", "macos"], license: "free", price: "無料", engine: "Mozc系", status: "active", ai: false, live: false, url: "https://www.google.co.jp/ime/", developer: "Google", note: "Web用語辞書を定期自動更新" },
  { name: "ATOK", type: "ime", platforms: ["windows", "macos", "android", "ios"], license: "paid", price: "月660円 / 年7,920円（Passportプレミアム）", engine: "独自", status: "active", ai: true, live: false, url: "https://www.justsystems.com/jp/products/atok/", developer: "ジャストシステム", note: "ジャストシステム。生成AI（ATOK MiRA）あり" },
  { name: "Microsoft IME", type: "ime", platforms: ["windows"], license: "free", price: "Windows同梱", engine: "独自", status: "active", ai: false, live: false, url: "https://support.microsoft.com/ja-jp/windows/microsoft-ime", developer: "Microsoft", note: "Windows標準" },
  { name: "Copilot Keyboard", type: "ime", platforms: ["windows"], license: "free", price: "無料", engine: "独自（生成AI）", status: "active", ai: true, live: false, url: "https://www.microsoft.com/ja-jp/area/atlife/CopilotKeyboardKyle", developer: "Microsoft", checked: "2026-12", note: "Windows 11専用の新しい日本語IME。生成AIで予測変換を強化。Microsoft IMEとは別にStoreから導入" },
  { name: "Beki IME", type: "ime", platforms: ["windows"], license: "free", price: "無料", engine: "独自（文法ルール＋辞書）", status: "active", ai: false, live: true, url: "https://forest.watch.impress.co.jp/docs/review/2161379.html", checked: "2026-12", note: "Windows 11向け。ライブ変換・予測補完・校正支援、Excel等を辞書にできるライブ辞書。カスタマイズ性が高い" },
  { name: "Apple 日本語入力", type: "ime", platforms: ["macos", "ios"], license: "free", price: "OS同梱", engine: "独自", status: "active", ai: false, live: true, url: "https://support.apple.com/ja-jp/guide/mac-help/mchl7bab1b9e/mac", developer: "Apple", note: "macOS / iOS標準。macOSはライブ変換あり" },
  { name: "かわせみ4", type: "ime", platforms: ["macos"], license: "paid", price: "3,300円買い切り", engine: "独自", status: "active", ai: false, live: false, url: "https://www.monokakido.jp/ja/kawasemi4.html", developer: "物書堂", note: "物書堂。macOS Ventura以降" },
  { name: "azooKey", type: "ime", platforms: ["ios", "macos"], license: "oss", price: "無料（MIT）", engine: "Zenzai / 独自", status: "active", ai: true, live: true, url: "https://github.com/azooKey", developer: "三輪敬太", note: "iOS・iPadOS版とmacOS版（azooKey-Desktop）。ニューラルかな漢字変換Zenzai、ライブ変換、カスタムキー" },
  { name: "Meltype", type: "ime", platforms: ["windows", "macos", "linux"], license: "oss", price: "無料（GPL-3.0）", engine: "Mozc + Zenzai", status: "active", ai: true, live: true, url: "https://github.com/yksr-melt/Meltype", developer: "yksr-melt", note: "2026-10-05公開。半角/全角キー不要で日英自動判定、ライブ変換あり。v1.6.0で全OSの変換がMozc+Zenzaiに統一。Mac・Linuxはプレビュー版" },
  { name: "Hayate", type: "ime", platforms: ["windows", "macos"], license: "free", price: "基本無料", engine: "独自（AI）", status: "beta", ai: true, live: true, url: "https://hayate.im", developer: "Hayate", note: "変換キー不要、打った端から漢字に。手を止めるとAIが文を見直す。macOS 15以降・Apple Silicon限定、Linux版は順番待ち" },
  { name: "Anthy", type: "ime", platforms: ["linux"], license: "oss", price: "無料", engine: "Anthy", status: "maintenance", ai: false, live: false, url: "https://github.com/anthy-unicode/anthy-unicode", note: "元のAnthyはメンテナンス終了。UTF-8対応フォークAnthy Unicodeが存続（URLはフォーク）。fcitx5 / IBus / uim対応" },
  { name: "SKK", type: "ime", platforms: ["linux", "windows", "macos"], license: "oss", price: "無料", engine: "SKK辞書", status: "maintenance", ai: false, live: false, url: "https://skk-dev.github.io/", note: "fcitx5-skk / ibus-skk / CSKK等。実装多数" },
  { name: "KKC", type: "ime", platforms: ["linux"], license: "oss", price: "無料", engine: "libkkc", status: "maintenance", ai: false, live: false, url: "https://github.com/ueno/libkkc", note: "fcitx5-kkc / ibus-kkc" },
  { name: "Gboard", type: "ime", platforms: ["android", "ios"], license: "free", price: "無料", engine: "独自", status: "active", ai: false, live: false, url: "https://support.google.com/gboard", developer: "Google", note: "Google製モバイルキーボード" },
  { name: "Simeji", type: "ime", platforms: ["android", "ios"], license: "free", price: "無料（課金あり）", engine: "独自", status: "active", ai: true, live: false, url: "https://simeji.me/", developer: "バイドゥ", note: "顔文字・きせかえが強い。SimejiAI・クラウド超変換・AI音声入力あり（変換エンジン自体のAI化とは別）" },
  { name: "Flick", type: "ime", platforms: ["ios", "android"], license: "free", price: "無料（課金あり）", engine: "独自", status: "active", ai: false, live: false, url: "https://flick.evixar.com/", developer: "IO", note: "フリック入力特化のモバイルキーボード" },

  { name: "CorvusSKK", type: "ime", platforms: ["windows"], license: "oss", price: "無料", engine: "SKK辞書", status: "active", ai: false, live: false, url: "https://github.com/nathancorvussolis/corvusskk", developer: "nathancorvussolis", note: "Windows用SKK風IME。Windows 10/11対応" },
  { name: "AquaSKK", type: "ime", platforms: ["macos"], license: "oss", price: "無料", engine: "SKK辞書", status: "maintenance", ai: false, live: false, url: "https://github.com/codefirst/aquaskk", developer: "codefirst", note: "macOS用SKK。ことえりのユーザ辞書も利用可" },
  { name: "macSKK", type: "ime", platforms: ["macos"], license: "oss", price: "無料", engine: "SKK辞書", status: "active", ai: false, live: false, url: "https://github.com/mtgto/macSKK", developer: "mtgto", note: "Swift/SwiftUI製のmacOS用SKK。2023年8月リリース、開発継続中" },
  { name: "mazec", type: "ime", platforms: ["ios", "android", "windows"], license: "paid", price: "有料", engine: "独自（手書き認識）", status: "active", ai: false, live: false, url: "https://product.metamoji.com/ja/anytime/mazec.html", developer: "MetaMoJi", note: "手書き日本語入力。交ぜ書き変換対応、MetaMoJi製" },

  { name: "Jasmine", type: "ime", platforms: ["android", "windows"], license: "oss", price: "無料", engine: "Jasmine変換", status: "active", ai: false, live: false, url: "https://zenn.dev/pakutoma/articles/832091bb49b794", developer: "pakutoma", note: "Mozc候補をLightGBMで並べ替える非ニューラル構成。ベンチマーク数値は容量帯・評価セットで変わるため要確認（2026-12）" },
  { name: "CSKK", type: "ime", platforms: ["linux"], license: "oss", price: "無料", engine: "SKK辞書", status: "active", ai: false, live: false, url: "", note: "fcitx5向けSKK実装（fcitx5-cskk）" },
  { name: "OpenWnn", type: "ime", platforms: ["android"], license: "oss", price: "無料", engine: "Wnn", status: "abandoned", ai: false, live: false, url: "", note: "Android初期のOSS日本語入力。ArtIME等の派生あり" },

  // --- 変換エンジン ---
  { name: "zenz", type: "engine", platforms: ["linux", "windows", "macos"], license: "oss", price: "無料", engine: "-", status: "active", ai: true, live: false, url: "", developer: "Miwa", note: "ニューラルかな漢字変換モデル。Zenzaiの基盤、Mozkeyの文脈補正に採用" },
  { name: "sweet-zenz", type: "engine", platforms: ["linux", "windows", "macos"], license: "oss", price: "無料", engine: "-", status: "active", ai: true, live: false, url: "", developer: "はる", note: "zenzを追加学習したモデル。Sweet IMEのAI変換に採用（v1.2）" },
  { name: "Zenzai", type: "engine", platforms: ["ios", "macos"], license: "oss", price: "無料（MIT）", engine: "-", status: "active", ai: true, live: true, url: "https://github.com/azooKey/AzooKeyKanaKanjiConverter", developer: "三輪敬太", note: "azooKeyのニューラルかな漢字変換。zenzモデルを利用、推論はローカル" },
  { name: "AzooKeyKanaKanjiConverter", type: "engine", platforms: ["ios", "macos", "android", "linux", "windows"], license: "oss", price: "無料（MIT）", engine: "-", status: "active", ai: true, live: true, url: "https://github.com/azooKey/AzooKeyKanaKanjiConverter", note: "azooKeyの変換エンジンを切り出したSwift Package。クロスプラットフォーム" },
  { name: "Mozcエンジン", type: "engine", platforms: ["linux", "windows", "macos", "android"], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/google/mozc", note: "統計的変換" },
  { name: "libkkc", type: "engine", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "maintenance", ai: false, live: false, url: "https://github.com/ueno/libkkc", note: "KKCの変換エンジン。N-gramモデル" },
  { name: "Jasmine変換", type: "engine", platforms: ["android", "windows"], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://zenn.dev/pakutoma/articles/832091bb49b794", note: "Mozc形式辞書・コストを使う軽量エンジン。AJIMEE-Bench Acc@1 88.5%（Zenzai 85.0%）" },
  { name: "combu-l1", type: "engine", platforms: ["linux", "windows", "macos"], license: "oss", price: "無料", engine: "-", status: "active", ai: true, live: true, url: "https://huggingface.co/4ltena/combu-l1-v1.0-28m", note: "28Mパラメータの超軽量ニューラル変換モデル。zenz互換、AJIMEE-200で85.5〜86%" },
  { name: "Canna", type: "engine", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "https://github.com/realh/canna", developer: "NEC", note: "NEC開発、後にOSS化。1990年〜の古典的かな漢字変換サーバー" },
  { name: "FreeWnn", type: "engine", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "https://github.com/hatuki/FreeWnn", developer: "オムロン", note: "WnnのOSS版。1987年〜、連文節変換の古典" },
  { name: "sj3", type: "engine", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "", developer: "ソニー", note: "ソニー開発、後にOSS化。漢字変換のみ" },
  { name: "POBox", type: "engine", platforms: ["android"], license: "free", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", developer: "ソニー", note: "ソニーの予測変換システム。Wnnと組み合わせて搭載された" },
  { name: "iWnn", type: "engine", platforms: ["android", "ios"], license: "paid", price: "端末搭載", engine: "-", status: "maintenance", ai: false, live: false, url: "", developer: "オムロン", note: "オムロンのモバイル向けWnn。多くのAndroid端末に搭載" },

  // --- フレームワーク ---
  { name: "fcitx5", type: "framework", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://fcitx-im.org/", note: "Linuxの入力メソッドフレームワーク。Mozc/Anthy/SKK/KKC/CSKK/Sweet IME等が載る" },
  { name: "IBus", type: "framework", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/ibus/ibus", note: "GNOME系で主流の入力メソッドフレームワーク" },
  { name: "uim", type: "framework", platforms: ["linux", "macos"], license: "oss", price: "無料", engine: "-", status: "maintenance", ai: false, live: false, url: "https://github.com/uim/uim", note: "Anthy/SKK等を内蔵。MacUIMもある" },

  // --- ベンチマーク ---
  { name: "AJIMEE-Bench", type: "benchmark", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/azooKey/AJIMEE-Bench", note: "Miwa（azooKey）作成のかな漢字変換ベンチマーク。Acc@1とCER、変換速度を測る。Mozc 55.0% / zenz-v3.2-small 85.0%" },
  { name: "Benchmarking LLMs for Chinese and Japanese IMEs (LREC 2026)", type: "benchmark", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "", note: "Zou et al. 中国語・日本語IMEの音声→文字生成と誤り訂正の2タスク。データセット・評価スクリプト公開" },

  // --- IME（追加） ---
  { name: "Sumire", type: "ime", platforms: ["android"], license: "oss", price: "無料", engine: "Mozc系", status: "active", ai: true, live: false, url: "https://github.com/KazumaProject/JapaneseKeyboard", developer: "KazumaProject", note: "完全オフライン・プライバシー重視（MIT）。AI機能（Zenz/Gemma）は任意でF-Droid Lite版には含まれない" },
  { name: "akaza", type: "ime", platforms: ["linux"], license: "oss", price: "無料", engine: "独自", status: "active", ai: false, live: false, url: "https://github.com/akaza-im/akaza", note: "IBus向け。Rust製、2gram言語モデルの統計的変換（MIT）。開発途中で非互換変更が入り得る" },
  { name: "Social IME", type: "ime", platforms: ["windows", "macos"], license: "free", price: "無料", engine: "独自（クラウド）", status: "abandoned", ai: false, live: false, url: "", note: "みんなの辞書を使うクラウド型IME" },
  { name: "ことえり", type: "ime", platforms: ["macos"], license: "free", price: "OS同梱", engine: "独自", status: "abandoned", ai: false, live: false, url: "", developer: "Apple", note: "旧macOS標準。現在のApple日本語入力の前身" },
  { name: "Japanist", type: "ime", platforms: ["windows"], license: "paid", price: "有料", engine: "独自", status: "maintenance", ai: false, live: false, url: "", developer: "富士通", note: "富士通。親指シフト対応で知られる" },
  { name: "EGBRIDGE", type: "ime", platforms: ["windows", "macos"], license: "paid", price: "有料", engine: "独自", status: "abandoned", ai: false, live: false, url: "", developer: "エルゴソフト", note: "エルゴソフト。廃盤、かわせみに継承" },
  { name: "ddskk", type: "ime", platforms: ["linux", "macos", "windows"], license: "oss", price: "無料", engine: "SKK辞書", status: "maintenance", ai: false, live: false, url: "https://github.com/skk-dev/ddskk", note: "Emacs用SKK実装" },

  // --- 辞書 ---
  { name: "SKK辞書", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/skk-dev/dict", note: "SKK-JISYO.L等。読み/候補/形式のテキスト辞書" },
  { name: "NEologd", type: "dictionary", platforms: [], license: "oss", price: "無料（Apache-2.0）", engine: "-", status: "maintenance", ai: false, live: false, url: "https://github.com/neologd/mecab-ipadic-neologd", note: "mecab-ipadic-NEologd。新語・固有名詞・ネットスラングに強い" },
  { name: "SudachiDict", type: "dictionary", platforms: [], license: "oss", price: "無料（Apache-2.0）", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/WorksApplications/SudachiDict", note: "Sudachi用辞書。small/core/fullの3サイズ" },
  { name: "UniDic", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://clrd.ninjal.ac.jp/unidic/", note: "国立国語研究所の形態素解析辞書" },
  { name: "Mozc UT辞書", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/utuhiro78/merge-ut-dictionaries", note: "utuhiro78作。SudachiDict/NEologd/人名/地名/Wikipedia見出し等をMozc用に整えた辞書群" },
  { name: "hajime-dictionary", type: "dictionary", platforms: [], license: "oss", price: "無料（CC BY-SA 4.0）", engine: "-", status: "active", ai: false, live: false, url: "https://github.com/KikuchiTomo/hajime-dictionary", note: "azooKey辞書にMozc/UT/NEologd/SudachiDict等を足した約432万語" },
  { name: "IPAdic", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "https://taku910.github.io/mecab/", note: "MeCabの標準辞書。更新は長く止まっているが品詞体系の基準として使われる" },

  // --- 配列・入力方式 ---
  { name: "QWERTYローマ字", type: "layout", platforms: ["windows", "macos", "linux", "android", "ios"], license: "", price: "-", engine: "-", status: "active", ai: false, live: false, url: "", note: "標準のローマ字入力" },
  { name: "JISかな", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "4段使う標準かな配列" },
  { name: "親指シフト（Nicola）", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "https://nicola.sunicom.co.jp/", note: "親指キー同時打鍵で拗音以外を1音1打。富士通発" },
  { name: "AZIK", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "https://hp.vector.co.jp/authors/VA002116/azik/azikinfo.htm", note: "QWERTYローマ字の上位互換拡張。二重母音・撥音拡張" },
  { name: "薙刀式", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "active", ai: false, live: false, url: "https://oookaworks.seesaa.net/", note: "同時打鍵系カナ配列。大岡俊彦作" },
  { name: "新下駄配列", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "4種の同時打鍵シフトで全モーラ1打を実現" },
  { name: "月配列", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "新JISを中指シフトで復活させた配列。派生多数" },
  { name: "飛鳥配列", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "親指シフト改良、連続シフトと清濁分置" },
  { name: "蜂蜜小梅配列", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "小梅配列＋蜂蜜マトリックスで拗音を同時打鍵" },
  { name: "カタナ式", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "人差し指と中指中心の行段系配列" },
  { name: "GODAN", type: "layout", platforms: ["android", "ios"], license: "", price: "-", engine: "-", status: "active", ai: false, live: false, url: "", developer: "Google", note: "Google日本語入力/GboardのGodanキーボード。子音と母音を組み合わせるモバイル配列" },

  // --- モバイルIME（追加） ---
  { name: "Microsoft SwiftKey", type: "ime", platforms: ["android", "ios"], license: "free", price: "無料", engine: "独自", status: "active", ai: false, live: false, url: "https://www.microsoft.com/ja-jp/swiftkey", developer: "Microsoft", note: "予測変換とグライド入力が強いモバイルキーボード" },
  { name: "FSKAREN", type: "ime", platforms: ["android"], license: "paid", price: "980円", engine: "独自", status: "maintenance", ai: false, live: false, url: "", developer: "富士通", note: "富士通系のAndroid日本語入力。手書き対応" },
  { name: "Wnn Keyboard Lab", type: "ime", platforms: ["android"], license: "free", price: "無料（課金あり）", engine: "iWnn", status: "maintenance", ai: false, live: false, url: "", developer: "オムロン", note: "オムロンのAndroidキーボード。クラウド辞書は2026年3月31日で終了" },
  { name: "アルテ日本語入力", type: "ime", platforms: ["android"], license: "free", price: "無料", engine: "独自", status: "maintenance", ai: false, live: false, url: "", note: "Android日本語キーボード" },
  { name: "WordBoard", type: "ime", platforms: ["ios", "android"], license: "free", price: "無料（課金あり）", engine: "-", status: "active", ai: false, live: false, url: "", note: "定型文入力に特化したキーボード" },

  // --- 音声入力 ---
  { name: "AmiVoice", type: "voice", platforms: ["windows", "ios", "android"], license: "paid", price: "有料", engine: "独自（音声認識）", status: "active", ai: true, live: false, url: "https://www.advanced-media.co.jp/", developer: "アドバンスト・メディア", note: "アドバンスト・メディアの音声認識。医療・コールセンター等でも利用" },
  { name: "VoiceInput", type: "voice", platforms: ["macos", "windows"], license: "paid", price: "US$19.99買い切り", engine: "Whisper（ローカル）", status: "active", ai: true, live: false, url: "https://www.momosoft.one/jp", note: "完全オフライン音声入力。ホットキーで話してカーソル位置にテキスト" },
  { name: "Google音声入力", type: "voice", platforms: ["android", "ios", "windows", "macos"], license: "free", price: "無料", engine: "独自（クラウド/端末）", status: "active", ai: true, live: false, url: "", note: "Gboard等に内蔵の音声入力" },
  { name: "Apple音声入力（ディクテーション）", type: "voice", platforms: ["macos", "ios"], license: "free", price: "OS同梱", engine: "独自", status: "active", ai: true, live: false, url: "", note: "macOS / iOS標準の音声入力" },
  { name: "Windows音声入力", type: "voice", platforms: ["windows"], license: "free", price: "OS同梱", engine: "独自", status: "active", ai: true, live: false, url: "", note: "Windows標準。Win+Hで起動" },

  // --- 既存カテゴリ強化 ---
  { name: "PRIME", type: "engine", platforms: ["linux", "macos"], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "", note: "予測入力システム。suikyoと組み合わせて使われた" },
  { name: "SCIM", type: "framework", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "abandoned", ai: false, live: false, url: "", note: "旧Linux入力メソッドフレームワーク。メンテナンス不足" },
  { name: "Hime", type: "framework", platforms: ["linux"], license: "oss", price: "無料", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "台湾発の入力メソッドフレームワーク。Anthy内蔵" },
  { name: "alt-cannadic", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "Canna用の拡張辞書" },
  { name: "EDICT2 / JMdict", type: "dictionary", platforms: [], license: "oss", price: "無料", engine: "-", status: "active", ai: false, live: false, url: "https://www.edrdg.org/jmdict/j_jmdict.html", note: "和英辞書。UT辞書等に取り込まれている" },
  { name: "フリック入力", type: "layout", platforms: ["android", "ios"], license: "", price: "-", engine: "-", status: "active", ai: false, live: false, url: "", note: "テンキーで上下左右にフリックして母音を選ぶモバイル標準" },
  { name: "トグル入力", type: "layout", platforms: ["android", "ios"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "ケータイ式の連打入力" },
  { name: "Dvorak", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "英語配列。ローマ字入力の土台として使う人も" },
  { name: "Colemak", type: "layout", platforms: ["windows", "macos", "linux"], license: "", price: "-", engine: "-", status: "maintenance", ai: false, live: false, url: "", note: "QWERTY改良の英語配列" },
];
