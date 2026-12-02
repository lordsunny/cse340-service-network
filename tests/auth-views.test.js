import {test} from 'node:test';
import assert from 'node:assert/strict';
import ejs from 'ejs';
import {fileURLToPath} from 'node:url';
const render = (page, data) => ejs.renderFile(fileURLToPath(new URL(`../src/views/${page}.ejs`, import.meta.url)), data);
const guest = {user:null,isLoggedIn:false,flashMessages:[],title:'Account'};
for (const page of ['register','login']) {
  test(`${page} renders without database data`, async () => {
    const html = await render(page,guest);
    assert.match(html,new RegExp(`action="/${page}"`));
    assert.match(html,/type="password"/);
  });
}
test('auth flash messages render', async () => {
  const html = await render('login',{...guest,flashMessages:[{type:'error',message:'Invalid email or password.'}]});
  assert.match(html,/Invalid email or password/);
});
