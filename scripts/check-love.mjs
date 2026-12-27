// Run after `npm run build`: node scripts/check-love.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'

const load = (name) => JSON.parse(fs.readFileSync(`src/data/love/${name}.json`, 'utf8'))
const articles = load('articles'),
  photos = load('photos'),
  wishes = load('wishes'),
  messages = load('messages')
assert.equal(articles.length, 5)
assert.equal(photos.length, 60)
assert.equal(wishes.length, 26)
assert.equal(messages.length, 2)
assert.equal(new Set(articles.map((a) => a.id)).size, articles.length)
assert.equal(new Set(photos.map((a) => a.id)).size, photos.length)
for (const a of articles) {
  assert.match(a.date, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(a.html.length > 0 && a.title.length > 0)
  assert.doesNotMatch(a.html, /<script|onerror=|javascript:|https?:\/\/[^"\s]+\.(png|jpg)/i)
  assert.ok(fs.existsSync(`dist/love/stories/${a.id}/index.html`))
  for (const image of a.images || []) assert.ok(fs.existsSync(`public${image.local}`))
}
for (const p of photos)
  for (const file of [p.src, p.thumbnail]) {
    assert.ok(file.startsWith('/love/photos/'))
    assert.ok(fs.statSync(`public${file}`).size > 100)
    assert.ok(fs.existsSync(`dist${file}`))
  }
assert.equal(
  articles.find((a) => a.id === '2').date,
  '2014-07-08',
  'Do not guess or rewrite source dates'
)
assert.equal(wishes.filter((w) => w.done).length, 23, 'Preserve legacy completion flags')
for (const path of ['', 'album/', 'stories/', 'wishlist/', 'guestbook/']) {
  const html = fs.readFileSync(`dist/love/${path}index.html`, 'utf8')
  assert.match(html, /noindex, follow/)
  assert.match(html, /data-pagefind-ignore/)
}
const home = fs.readFileSync('dist/index.html', 'utf8')
assert.match(home, /href="\/love"/)
assert.doesNotMatch(home, /href="https:\/\/lovehyf.solejay.cn\//)
assert.match(fs.readFileSync('dist/love/index.html', 'utf8'), /有一种浪漫的爱/)
console.log(
  'Love migration checks passed: 5 articles, 60 photos, 26 wishes, 2 messages, local assets and blog entry.'
)
