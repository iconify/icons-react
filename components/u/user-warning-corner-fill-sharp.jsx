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
		"content": `<style>.l68d3fb1m {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m11 10.675V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a7 7 0 0 1 .362-2.223a7 7 0 0 1 10.933-3.306a7 7 0 0 1 1.536 1.648c.11.165.169.358.169.556M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="l68d3fb1m"/>`,
		"fallback": "coolicons:user-warning-corner-fill-sharp",
	});
}

export default Component;
