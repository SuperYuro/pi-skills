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
- エージェントは変更を加えず `Plan:` 見出しの番号付きプランを作成します
- プラン完了後に **Execute / Stay / Refine** を選択
- 実行中は `[DONE:n]` タグでステップ進捗を追尾し、フッターに `📋 2/5` と進捗ウィジェットを表示
- 状態はセッションに永続化され、`/resume` 後も復元します
- 起動時に有効にする場合は `pi --plan` フラグも使用できます

インストール時は `extensions/plan-mode/`（公式サンプルと同様に MIT ライセンスの Pi 同梱コードをベースに、未使用ツール参照のみ整理）が含まれる点にご留意ください。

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
│   └── plan-mode/
│       ├── index.ts  # /plan・/todos・Ctrl+Alt+P を登録（サブディレクトリは index.ts がエントリ）
│       └── utils.ts  # bash allowlist判定とプラン/進捗の抽出
└── prompts/
    └── init.md       # ファイル名がそのまま /init になる
```
