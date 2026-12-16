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
		"content": `<style>.a2jqnsblc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.801 28.499c-1.367-1.367-1.347-3.563.02-4.93a3.5 3.5 0 0 1 4.95 0m-7.273 4.93h2.303");
}

.l3wl_8b9h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.498 34.499a3 3 0 0 1 0-6m0 6h28.5m-21.23-10.93a8 8 0 0 1 11.108-9.321c2.818 1.314 4.815 4.338 4.815 7.447m.007.004a7.5 7.5 0 1 1 5.303 12.803");
}
</style><path class="l3wl_8b9h"/><path class="a2jqnsblc"/>`,
		"fallback": "arcticons:bewcloud",
	});
}

export default Component;
