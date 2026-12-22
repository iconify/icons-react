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
		"content": `<style>.f2tseobrv {
  fill: currentColor;
  d: path("M2 20V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7.535a1 1 0 0 1-2 0V9H4v10h10a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1m17-5v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="f2tseobrv"/>`,
		"fallback": "coolicons:window-warning-corner-fill-sharp",
	});
}

export default Component;
