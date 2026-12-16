import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a6nl-9_7o {
  cx: 29.773px;
  cy: 19.011px;
  r: 0.75px;
  fill: currentColor;
}

.dn2j2kbny {
  cx: 18.17px;
  cy: 19.011px;
  r: 0.727px;
  fill: currentColor;
}

.kw3z6fq1t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.968 18.643c-.032 3.122 1.748 3.322 2.74 2.046");
}

.np2_drb_e {
  fill: currentColor;
  d: path("M24.75 32.471a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}

.s6dc2ob1t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.72 6.782c-1.21-.048-2.441 1.18-3.577 2.944c-.34.528-.827 1.19-1.362 1.938q-.878-.034-1.781-.033q-1.246 0-2.445.062c-.879-3.036-2.32-4.847-3.86-4.847c-1.849 0-3.451 2.301-4.212 6.344c-4.02 1.96-6.661 6.091-6.661 13.236C6.822 39.103 14.446 41.22 24 41.22s17.178-2.718 17.178-14.794c0-7.106-2.737-11.251-6.788-13.225c-.337-.973-.442-1.716-.603-2.461c-.47-2.167-1.548-3.698-2.827-3.932a2 2 0 0 0-.24-.026");
}

.wpmrtxzqs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.567 18.643c-1.507-.637-3.217-.91-4.804-.995m4.507 3.52a49 49 0 0 0-6.123 1.219m27.369-1.442c2.404.145 4.476.534 6.248 1.057m-6.395-3.656c1.153-.488 2.866-.728 4.726-.82m-15.127 1.117c.016 3.137-1.586 3.195-2.741 2.046");
}
</style><path class="s6dc2ob1t"/><path class="wpmrtxzqs"/><path class="np2_drb_e"/><circle class="dn2j2kbny"/><circle class="a6nl-9_7o"/><path class="kw3z6fq1t"/>`,
		"fallback": "arcticons:colorgram",
	});
}

export default Component;
