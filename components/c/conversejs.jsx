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
		"content": `<style>.cdzb-dbeb {
  cx: 24px;
  cy: 24px;
  r: 21.501px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.gazmcnljx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.142 23.796v5.81l5.565-6.543m-4.45 14.2a1.162 1.162 0 1 1-2.325 0a1.162 1.162 0 0 1 2.325 0m6.392-24.482a1.162 1.162 0 1 1-2.325 0a1.162 1.162 0 0 1 2.325 0");
}

.p8qk6pm-i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5a10.46 10.46 0 0 1 2.707 20.563m-5.565.733A11.04 11.04 0 0 0 24 45.5");
}
</style><circle class="cdzb-dbeb"/><path class="p8qk6pm-i"/><path class="gazmcnljx"/>`,
		"fallback": "arcticons:conversejs",
	});
}

export default Component;
