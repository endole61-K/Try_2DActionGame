# Blink Arena

TypeScript + Canvas 2D + Vite で作る、ブラウザ用の 2D 見下ろしアクションゲームです（ゲームライブラリは使いません）。

- 企画: [docs/game-design.md](docs/game-design.md)
- タスク: [docs/tasks.md](docs/tasks.md)
- 技術選定: [docs/tech-stack.md](docs/tech-stack.md)

## 必要なもの

- Node.js（LTS 版）と npm
- Git
- ブラウザ（Chrome または Edge）

## 使い方

コマンドはプロジェクトのフォルダ（`E:\AIDD\Try_2DAction`）で実行します。

### 1. 依存パッケージを入れる（最初の1回、または package.json が変わったとき）

```
npm install
```

### 2. 開発サーバーを起動する

```
npm run dev
```

表示された URL（通常は http://localhost:5173/ ）をブラウザで開くと、紺色の画面に「Blink Arena」と表示されます。
ファイルを保存すると、ブラウザが自動で更新されます。

止めるときは、コマンドを実行したターミナルで `Ctrl + C` を押します。

### 3. 型チェックをする

```
npx tsc --noEmit
```

エラーが0件なら何も表示されずに終わります。

**注意: 開発サーバー（`npm run dev`）は型チェックをしません。** 型エラーがあってもブラウザでは動いてしまうので、**コミットする前に必ず `npx tsc --noEmit` を実行**してください。VS Code を使っている場合は、型エラーの箇所に赤い波線が出ます。

### 4. 公開用にビルドする

```
npm run build
```

型チェック（`tsc`）のあとにビルドが行われ、`dist/` フォルダに公開用ファイルができます。型エラーがあるとビルドは失敗します（正しい挙動です）。

ビルド結果をブラウザで確認したいときは `npm run preview` を実行し、表示された URL（通常は http://localhost:4173/ ）を開きます。

## PowerShell で npm が動かないとき

PowerShell で `npm` を実行すると「このシステムではスクリプトの実行が無効になっているため…」というエラーが出ることがあります。その場合は、次のどちらかで実行してください（実行ポリシーの設定は変えなくて大丈夫です）。

- `npm` の代わりに `npm.cmd`、`npx` の代わりに `npx.cmd` を使う
  - 例: `npm.cmd run dev`、`npx.cmd tsc --noEmit`
- Git Bash を開いて、そこで `npm run dev` などを実行する
  - Git Bash ではフォルダの指定が `cd /e/AIDD/Try_2DAction` になります

## フォルダ構成

```
index.html      ページ本体（Canvas を置いている）
src/main.ts     ゲームのプログラム（ここから始まる）
src/style.css   ページの見た目（Canvas を中央に置く）
public/         そのまま配信されるファイル（アイコンなど）
docs/           企画・タスク・技術選定
```
