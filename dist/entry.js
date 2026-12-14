const script = document.currentScript;
const root = new URL('.', script.src);
const embeddedCake = window.parent !== window && document.referrer &&
  new URL(document.referrer).origin === location.origin &&
  new URL(location.href).searchParams.get('embedded') === '1';

function startScene() {
  document.getElementById('entry-gate')?.remove();
  document.documentElement.removeAttribute('data-locked');
  window.showArrival?.();
  const module = document.createElement('script');
  module.type = 'module';
  module.src = script.dataset.scene;
  document.body.append(module);
}

if (embeddedCake) {
  startScene();
} else {
  const gate = document.createElement('div');
  gate.id = 'entry-gate';
  gate.innerHTML = `
    <form>
      <img src="${root}assets/arrival-pencil-ufo.webp" alt="">
      <label for="entry-code">请输入我们的暗号</label>
      <input id="entry-code" type="password" inputmode="numeric" autocomplete="off"
        required aria-describedby="entry-error" placeholder="四位数字">
      <button type="submit">进入小宇宙</button>
      <p id="entry-error" role="alert"></p>
    </form>`;
  document.body.append(gate);
  const field = gate.querySelector('input');
  const error = gate.querySelector('p');
  field.oninput = () => { error.textContent = ''; };
  gate.querySelector('form').onsubmit = async event => {
    event.preventDefault();
    const bytes = new TextEncoder().encode(field.value);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (hash === '131e27b7715c43825f14696b907812d34fb86a529dd8c98fedbf87016f5d9149') {
      startScene();
      return;
    }
    error.textContent = '暗号不对，再试一次吧';
    field.value = '';
    field.focus();
  };
}
