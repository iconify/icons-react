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
		"content": `<style>.b6airyb1t {
  fill: currentColor;
  d: path("M15.155 22h-6.31a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22M13 10a1 1 0 0 0-2 0v2H9a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2h-2Z");
}
</style><path class="b6airyb1t"/>`,
		"fallback": "coolicons:pentagon-plus-fill-round",
	});
}

export default Component;
