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
		"content": `<style>.x1-hkdbce {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 38.397c10.238-8.205 4.517-22.508 26.348-26.95C19.427 20.405 29.514 34.71 5.5 38.397m19.046-10.2c6.963-4.78 4.328-16.787 17.954-18.594c-7.83 8.205-5.57 17.013-17.954 18.594");
}
</style><path class="x1-hkdbce"/>`,
		"fallback": "arcticons:highest-aviate",
	});
}

export default Component;
