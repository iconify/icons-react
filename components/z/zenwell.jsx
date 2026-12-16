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
		"content": `<style>.ngnhweb7x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.874 34.275h-6.052a3.47 3.47 0 0 0-3.472 3.472v1.363");
}

.t6tfzccwp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.419 39.11a3.518 3.518 0 0 0 1.348-6.77l-7.084-2.936v-3.962c5.484 6.34 11.649 6.363 13.856 6.128a1.08 1.08 0 0 0 .951-.937a1.09 1.09 0 0 0-.794-1.19c-7.634-2.222-13.055-8.222-14.743-10.327a1.93 1.93 0 0 0-1.505-.726h-2.896c-.588 0-1.138.267-1.505.726c-1.688 2.105-7.109 8.105-14.743 10.326c-.524.153-.867.65-.794 1.191c.067.495.454.884.95.937c2.208.235 8.373.213 13.856-6.128v3.962l-7.083 2.936a3.519 3.519 0 0 0 1.347 6.77z");
}

.xjrpywsza {
  cx: 24px;
  cy: 12.574px;
  r: 3.683px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="xjrpywsza"/><path class="t6tfzccwp"/><path class="ngnhweb7x"/>`,
		"fallback": "arcticons:zenwell",
	});
}

export default Component;
