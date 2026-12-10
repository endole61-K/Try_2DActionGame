import './style.css'

// ゲーム画面の大きさ（ピクセル）
const WIDTH = 960
const HEIGHT = 540

// Canvas 要素を取得する。見つからない場合は null が返るので、チェックしてエラーにする
const canvas = document.querySelector<HTMLCanvasElement>('#game')
if (canvas === null) {
  throw new Error('Canvas 要素 #game が見つかりません')
}
canvas.width = WIDTH
canvas.height = HEIGHT

// 2D 描画用のコンテキストを取得する。これも null の可能性があるのでチェックする
const ctx = canvas.getContext('2d')
if (ctx === null) {
  throw new Error('Canvas の 2D コンテキストを取得できません')
}

// 背景を紺色で塗りつぶす
ctx.fillStyle = '#1a2a5e'
ctx.fillRect(0, 0, WIDTH, HEIGHT)

// 中央にタイトル文字を描く
ctx.fillStyle = '#ffffff'
ctx.font = 'bold 48px sans-serif'
ctx.textAlign = 'center'
ctx.textBaseline = 'middle'
ctx.fillText('Blink Arena', WIDTH / 2, HEIGHT / 2)
