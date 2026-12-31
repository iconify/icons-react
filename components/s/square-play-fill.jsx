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
		"content": `<style>.w_ydqwbwo {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m4 7v6c0 .239.075.47.216.664c.257.353.685.508 1.112.508c.39 0 .771-.104 1.119-.278l4-2a2.116 2.116 0 0 0 0-3.788l-4-2a2.5 2.5 0 0 0-1.119-.278c-.427 0-.855.155-1.112.508A1.13 1.13 0 0 0 9 9");
}
</style><path class="w_ydqwbwo"/>`,
		"fallback": "coolicons:square-play-fill",
	});
}

export default Component;
