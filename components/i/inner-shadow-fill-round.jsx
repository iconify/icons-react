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
		"content": `<style>.e0_krccve {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m12 4h-8a5 5 0 0 0-5 5v8a1 1 0 0 0 2 0v-8a3 3 0 0 1 3-3h8a1 1 0 0 0 0-2");
}
</style><path class="e0_krccve"/>`,
		"fallback": "coolicons:inner-shadow-fill-round",
	});
}

export default Component;
