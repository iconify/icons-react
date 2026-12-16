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
		"content": `<style>.czlmgj3uq {
  cx: 13.816px;
  cy: 24px;
  r: 9.316px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rlrwxkbcw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M39.116 32.675v-6.659c0-.946-1.144-1.42-1.813-.75l-7.41 7.409m-4.384-12.821h9.966m-22.448 1.013za1.34 1.34 0 0 0 1.579 0c1.052-.765 2.468.264 2.066 1.5c-.18.554.017 1.16.487 1.502c1.052.764.512 2.428-.789 2.428c-.581 0-1.097.375-1.277.928c-.401 1.237-2.151 1.237-2.553 0a1.34 1.34 0 0 0-1.277-.928c-1.3 0-1.841-1.664-.79-2.428c.471-.342.668-.948.488-1.501c-.401-1.237 1.014-2.266 2.066-1.501");
}

.su3g8dbap {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.512 19.86v-.794a4.387 4.387 0 0 1 4.376-4.376h9.221c2.423 0 4.391 1.968 4.391 4.376v9.222a4.4 4.4 0 0 1-4.39 4.39m-13.407-3.083c.558 1.776 2.232 3.083 4.185 3.083m-4.178-3.089l14.606-14.607");
}
</style><circle class="czlmgj3uq"/><path class="su3g8dbap"/><path class="rlrwxkbcw"/>`,
		"fallback": "arcticons:goboult-fit",
	});
}

export default Component;
