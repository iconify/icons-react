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
		"content": `<style>.c-j-sibur {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.341 12.412a10 10 0 0 1 19.319 0M24 23.5a12 12 0 0 1-12.667 8.226M24 23.5a12 12 0 0 0 12.667 8.226");
}

.cvekk0jiv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.557 26.635a13 13 0 1 1-25.114 0m25.114 0L33.659 12.41m-19.318.002l-2.898 14.224m5.722-14.224c3.255 0 4.301-2.47 5.335-4.26c1.117 1.935 4.03 4.26 8.334 4.26M18.5 15c1.412-1.412 2.587-1.413 4 0m0 5.5c.87.502 2.131.501 3 0m0-5.5c1.412-1.412 2.587-1.413 4 0");
}

.dbp-n_b_k {
  cx: 24px;
  cy: 15.5px;
  r: 7.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tn6jvyp5f {
  cx: 28px;
  cy: 18px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.vm6evpbjd {
  cx: 20px;
  cy: 18px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="c-j-sibur"/><circle class="dbp-n_b_k"/><path class="cvekk0jiv"/><circle class="vm6evpbjd"/><circle class="tn6jvyp5f"/>`,
		"fallback": "arcticons:baikal",
	});
}

export default Component;
