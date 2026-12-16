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
		"content": `<style>.mnpptvb8y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.07 5.5v37H9.5c-2.21 0-4-1.79-4-4v-29c0-2.21 1.79-4 4-4zM42.5 31.28v7.22a4 4 0 0 1-4 4H22.88v-9.22a2 2 0 0 1 2-2zm0-21.78v18.36H22.88V17.5c0-6.627 5.373-12 12-12h3.62a4 4 0 0 1 4 4");
}
</style><path class="mnpptvb8y"/>`,
		"fallback": "arcticons:winx-launcher",
	});
}

export default Component;
