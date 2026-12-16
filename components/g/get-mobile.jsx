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
		"content": `<style>.ezmp33bcu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.666 19.262h6.278m-3.139 9.476v-9.476M21.639 24h3.089m1.649 4.738h-4.738v-9.476h4.738M18.334 22.4a3.139 3.139 0 1 0-6.278 0v3.2a3.14 3.14 0 1 0 6.278 0h-3.139");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect class="j3s9ivbxi"/><path class="ezmp33bcu"/>`,
		"fallback": "arcticons:get-mobile",
	});
}

export default Component;
