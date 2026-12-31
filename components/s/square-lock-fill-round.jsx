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
		"content": `<style>.p9hdgeb3g {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m8 9.267V10a3 3 0 1 0-6 0v1.267A2 2 0 0 0 8 13v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2c0-.715-.38-1.376-1-1.733M13 11h-2v-1a1 1 0 0 1 2 0Z");
}
</style><path class="p9hdgeb3g"/>`,
		"fallback": "coolicons:square-lock-fill-round",
	});
}

export default Component;
