# pi-skills

Piで使用するPrompt Template / Skillを集めたリポジトリ。Piパッケージとしてグローバルにインストールできます。

## Commands

| Command | Description |
|---|---|
| `/init [file]` | コードベースを解析して `AGENTS.md`（または指定ファイル）を生成・改善する |
| `/plan` | プランモード（読み取り専用）をトグル。`Ctrl+Alt+P` でも切替可 |
| `/todos` | プランのステップ進捗を表示 |

## Plan モード

公式サンプル（Pi同梱の `examples/extensions/plan-mode`）ベースの拡張です。

- `/plan` で有効化すると `edit` / `write` ツールが無効になり、bash は読み取り系コマンド（`cat`, `rg`, `git status` など）の allowlist に制限されます
- プラン作成中は最新情報が必要になると `web_search`（RustXNG）での調査が指示されます（このツールはプランモード中でも利用可能）
- エージェントは変更を加えず `Plan:` 見出しの番号付きプランを作成します
- プラン完了後に **Execute / Stay / Refine** を選択
- 実行中は `[DONE:n]` タグでステップ進捗を追尾し、フッターに `📋 2/5` と進捗ウィジェットを表示
- 状態はセッションに永続化され、`/resume` 後も復元します
- 起動時に有効にする場合は `pi --plan` フラグも使用できます

インストール時は `extensions/plan-mode/`（公式サンプルと同様に MIT ライセンスの Pi 同梱コードをベースに、未使用ツール参照のみ整理）が含まれる点にご留意ください。

## Web検索（`web_search` ツール）

[RustXNG](https://github.com/sahenjp/rustxng)（SearXNG の Rust 再実装）メタ検索エンジンを使う LLM 用ツールです。エージェントが自律的に最新情報・ニュースなどを検索します（日本語優先）。SearXNG から移行済みで、上位5件の切り出しはクライアント側ではなくサーバー側の `max_results` パラメータで行います。

### 使い方

1. 同梱の Docker 設定で RustXNG を起動します:

   ```bash
   cd rustxng
   docker compose up -d   # http://localhost:8080（ホスト側）
   ```

2. Pi を起動し、普通に「最新のAIニュースを調べて」などと指示するだけで `web_search` が使われます。

### 環境変数

| 変数名 | デフォルト値 | 説明 |
|---|---|---|
| `RUSTXNG_URL` | `http://localhost:8080` | RustXNG インスタンスのベース URL |
| `SEARXNG_URL` | — | 後方互換用の別名。`RUSTXNG_URL` が未設定の場合のみ参照されます |

検索結果が返らない場合は、`RUSTXNG_URL` の妥当性（`curl http://localhost:8080/healthz`）と、`max_results` などの RustXNG 拡張パラメータがサポートされていない素の SearXNG インスタンスを指していないことを確認してください。

## 確認事項の質問（`questionnaire` ツール）

公式サンプル（MIT）そのままの拡張です。エージェントが要件の不明点・技術選定・方針の確認などを行う際、ターンを終了せず TUI 上のUIで回答を収集します。

- 1問なら選択肢リスト、複数問ならタブ切り替え（Q1 → Q2 → … → Submit）で回答
- 各問に自由入力（"Type something"）可能
- Plan モードでは「不明点があれば `questionnaire` で質問せよ」と注入指示されています（ツール自体は常時有効）

## Install

リポジトリをpushした後、グローバル（個人設定）にインストール:

```bash
pi install git:github.com/SuperYuro/pi-skills
```

開発中に手元のチェックアウトを直接読み込ませる場合:

```bash
pi install /home/yuro/.ghq/github.com/SuperYuro/pi-skills
```

インストール後、起動中なら `/reload`、または `pi` を再起動すると `/init` が使えるようになります。

## Update

```bash
pi update --extensions
```

## Layout

```text
pi-skills/
├── package.json      # pi-packageキーワードでPiパッケージとして発見される
├── extensions/
│   ├── plan-mode/
│   │   ├── index.ts  # /plan・/todos・Ctrl+Alt+P を登録（サブディレクトリは index.ts がエントリ）
│   │   └── utils.ts  # bash allowlist判定とプラン/進捗の抽出
│   ├── rustxng-search/
│   │   └── index.ts  # web_search ツールを登録（RustXNG を叩く）
│   └── questionnaire/
│       └── index.ts  # questionnaire ツールを登録（選択肢UIでユーザーに質問）
├── prompts/
│   └── init.md       # ファイル名がそのまま /init になる
└── rustxng/          # Piリソースではない補助資産（ローカルRustXNG用のdocker-compose設定とsettings.toml）
```
