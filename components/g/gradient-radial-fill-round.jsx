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
		"content": `<style>.f_0bpcqwh {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 10a5 5 0 1 0 10.001-.001A5 5 0 0 0 7 12");
}
</style><path class="f_0bpcqwh"/>`,
		"fallback": "coolicons:gradient-radial-fill-round",
	});
}

export default Component;
