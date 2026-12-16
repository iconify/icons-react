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
		"content": `<style>.mu43c6bum {
  cx: 14px;
  cy: 28px;
  r: 3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.visr0sbgk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.75 25a3 3 0 0 1 3 3m-3-11c1.933 0 3.5.795 3.5 3s-1.567 3-3.5 3");
}

.wjrft0bls {
  cx: 14px;
  cy: 20px;
  r: 3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.y3m2_rboa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 32.75h14.375a4.625 4.625 0 0 0 0-9.25a4.125 4.125 0 1 0 0-8.25H4.5v3h1a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1h-1zm9.5-17.5V17m0 6v2m0 6v1.75m17.75-17.5v13.5a1 1 0 0 0 1 1h1v3H24.5v-3h1a1 1 0 0 0 1-1v-6.5h-2v-3c2.198 0 3.75-2.614 3.75-3.992l8.875-.008a4.375 4.375 0 0 1 0 8.75a4.375 4.375 0 0 1 4.375 4.375c0 1.919 1.713 1.07 2 0c0 3.761-1.982 4.375-4.375 4.375c-1.657 0-4.375 0-4.375-4.75");
}
</style><path class="visr0sbgk"/><circle class="wjrft0bls"/><circle class="mu43c6bum"/><path class="y3m2_rboa"/>`,
		"fallback": "arcticons:baskin-robbins",
	});
}

export default Component;
