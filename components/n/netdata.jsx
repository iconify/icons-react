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
		"content": `<style>.djaiomjfb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 24c0 8.56-6.94 15.5-15.5 15.5h-6.5l-15-31H27c8.56 0 15.5 6.94 15.5 15.5");
}
</style><path class="djaiomjfb"/>`,
		"fallback": "arcticons:netdata",
	});
}

export default Component;
