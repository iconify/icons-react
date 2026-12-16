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
		"content": `<style>.i6re5vjea {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.525 5.383v12.333h12.333V30.05h12.334V5.383z");
}

.vyv8448hq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.858 42.383V30.05H17.525V17.716H5.191v24.667z");
}
</style><path class="i6re5vjea"/><path class="vyv8448hq"/>`,
		"fallback": "arcticons:monochrome-2",
	});
}

export default Component;
