import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ABOUT_PREVIEW_GROUPS, aboutPreviewGroup, findAboutPreview, aboutPreviewSources } from './aboutPreviewSlots.js';

const fintarg = { name: 'Fintarg — Official Application', url: 'https://fintarg-official.vercel.app/' };
const raxwo = { name: 'Raxwo (Pvt) Ltd', url: 'https://raxwo.lk/' };
const image = (title, device, imageUrl, kind = 'screen') => ({ title, device, imageUrl, kind });

test('two independent sets of three unique slots', () => {
  const slots = ABOUT_PREVIEW_GROUPS.flatMap((g) => g.slots);
  assert.equal(slots.length, 6);
  assert.equal(new Set(slots.map((s) => s.title + ':' + s.device)).size, 6);
  assert.equal(aboutPreviewGroup(raxwo).key, 'raxwo');
  assert.equal(aboutPreviewGroup(fintarg).key, 'fintarg');
});
test('Raxwo CMS images map to home, services and products in order', () => {
  const items = [
    image('raxwo-about-products', 'pc', '/products.jpg'),
    image('raxwo-about-home', 'pc', '/home.jpg'),
    image('raxwo-about-services', 'pc', '/services.jpg'),
    image('raxwo-about-home', 'pc', '/gallery.jpg', 'gallery'),
  ];
  assert.deepEqual(aboutPreviewSources(raxwo, items).map((s) => s[0]), ['/home.jpg', '/services.jpg', '/products.jpg']);
  assert.equal(aboutPreviewGroup({ name: 'Raxwo Sri Lanka', url: 'https://www.raxwo.lk/' }).key, 'raxwo');
});
test('existing Fintarg sign-in, create-account and legacy tablet previews still work', () => {
  const legacy = [
    image('fintarg-sign-in', 'pc', '/sign.jpg'),
    image('fintarg-create-account', 'pc', '/create.jpg'),
    image('fintarg-create-account', 'tab', '/tablet.jpg'),
  ];
  assert.deepEqual(aboutPreviewSources(fintarg, legacy).map((s) => s[0]), ['/sign.jpg', '/create.jpg', '/tablet.jpg']);
  const additional = image('fintarg-about-extra', 'pc', '/dashboard.jpg');
  const slot = ABOUT_PREVIEW_GROUPS[0].slots[2];
  assert.equal(findAboutPreview([...legacy, additional], slot), additional);
});
test('missing CMS assets retain original static fallbacks; unrelated records do not leak into About', () => {
  const items = [image('fintarg-goals', 'pc', '/goals.jpg'), image('raxwo-about-home', 'tab', '/wrong-device.jpg')];
  assert.deepEqual(aboutPreviewSources(raxwo, items), [
    ['/portfolio/raxwo/raxwo-1.png'], ['/portfolio/raxwo/raxwo-2.png'], ['/portfolio/raxwo/raxwo-3.png'],
  ]);
  assert.deepEqual(aboutPreviewSources({name:'Other',url:'https://example.com/'}, items, ['other.png']), [['/portfolio/raxwo/other.png']]);
});
