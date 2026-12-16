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
		"content": `<style>.mog4fo4mj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.07 22.346V42.5H9.5a4 4 0 0 1-4-4V24.346a2 2 0 0 1 2-2zM42.5 31.28v7.22a4 4 0 0 1-4 4H22.88V31.28zm0-5.934v2.514H22.88v-5.514H39.5a3 3 0 0 1 3 3M24 5.5l-8.037 9.276l-8.785-7.789c-.651-.576-1.678-.115-1.678.755v11.323h37V7.742c0-.87-1.027-1.331-1.678-.755l-8.785 7.789z");
}
</style><path class="mog4fo4mj"/>`,
		"fallback": "arcticons:winx-launcher-ultimate",
	});
}

export default Component;
