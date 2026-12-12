# pi-skills

Piで使用するPrompt Template / Skillを集めたリポジトリ。Piパッケージとしてグローバルにインストールできます。

## Commands

| Command | Description |
|---|---|
| `/init [file]` | コードベースを解析して `AGENTS.md`（または指定ファイル）を生成・改善する |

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
└── prompts/
    └── init.md       # ファイル名がそのまま /init になる
```
