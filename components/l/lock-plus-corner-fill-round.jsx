import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.m3s21m2az {
  fill: currentColor;
  d: path("M7 8.099V7a5 5 0 0 1 10 0v1.101a5 5 0 0 1 1.71.696a4.97 4.97 0 0 1 1.846 2.14a1 1 0 0 1-1.322 1.323a3.004 3.004 0 0 0-4.162 2.063a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22H8a5 5 0 0 1-5-5v-4a5.01 5.01 0 0 1 4-4.901M15 8V7a3 3 0 1 0-6 0v1Zm4 7v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="m3s21m2az"/>`,
		"fallback": "coolicons:lock-plus-corner-fill-round",
	});
}

export default Component;
