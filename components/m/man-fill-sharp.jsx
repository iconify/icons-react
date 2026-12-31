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
		"content": `<style>.sw4ucob7i {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M17 10v5a1 1 0 0 1-1 1h-1v5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-5H8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1");
}
</style><path class="sw4ucob7i"/>`,
		"fallback": "coolicons:man-fill-sharp",
	});
}

export default Component;
