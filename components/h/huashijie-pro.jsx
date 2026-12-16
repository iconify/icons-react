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
		"content": `<style>.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.zeuaxkm9u {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.025 26.414c.8 4.292-1.164 7.659-5.362 8.982c-5.124 1.617-9.406-.583-11.958-3.62c-1.002-1.194.153-2.838 1.572-2.695c.798.08 1.322.08 1.937-.927c.567-5.288 4.836-6.81 8.28-6.624c-.308 2.526 2.64 5.386 5.53 4.884m.001 0L42.5 13.338M23.495 21.53L35.25 5.5");
}
</style><path class="wxkc7kbcl"/><path class="zeuaxkm9u"/>`,
		"fallback": "arcticons:huashijie-pro",
	});
}

export default Component;
