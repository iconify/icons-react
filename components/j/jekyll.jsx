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
		"content": `<style>.bujvt0y1k {
  cx: 19.459px;
  cy: 32.276px;
  r: 0.75px;
  fill: currentColor;
}

.c-7qo2k5d {
  cx: 21.959px;
  cy: 23.776px;
  r: 0.75px;
  fill: currentColor;
}

.dhpjy_5ds {
  cx: 24.459px;
  cy: 26.776px;
  r: 0.75px;
  fill: currentColor;
}

.fp-s2ompj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.21 28.776a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0");
}

.n70554b8c {
  cx: 20.959px;
  cy: 35.276px;
  r: 0.75px;
  fill: currentColor;
}

.qrg_4c4cw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.676 10.735L22.579 38.477c-.898 2.812-2.977 4.702-5.818 3.8c-2.757-1.135-3.136-3.92-2.016-6.651L24.84 7.89");
}

.sb7xu9b3h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.847 24.354c.945-2.597 4.406-3.518 6.315-3.446s5.11-3.57 5.11-3.57M24.597 6.486c-.181.499-.092.973.264 1.432m8.079 2.734q.593-.234.81-.834c.467-1.282-.853-2.403-3.903-3.513s-4.784-1.1-5.25.181");
}

.z6jqdtbnm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.515 8.03c.326.446 1.05.88 2.164 1.32c1.254.498 2.14.664 2.67.471");
}
</style><path class="fp-s2ompj"/><path class="qrg_4c4cw"/><path class="sb7xu9b3h"/><path class="z6jqdtbnm"/><circle class="dhpjy_5ds"/><circle class="c-7qo2k5d"/><circle class="bujvt0y1k"/><circle class="n70554b8c"/>`,
		"fallback": "arcticons:jekyll",
	});
}

export default Component;
