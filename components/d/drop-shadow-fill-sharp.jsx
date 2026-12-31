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
		"content": `<style>.fyl0qpbmr {
  fill: currentColor;
  d: path("M2 17V3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1M21 6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h10a2 2 0 0 0 2-2V7a1 1 0 0 1 1-1Z");
}
</style><path class="fyl0qpbmr"/>`,
		"fallback": "coolicons:drop-shadow-fill-sharp",
	});
}

export default Component;
