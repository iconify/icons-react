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
		"content": `<style>.qh8-dh8on {
  fill: currentColor;
  d: path("M17.888 17.502a2.387 2.387 0 0 1-3.335 2.892l-1.211-.605a3 3 0 0 0-2.684 0l-1.211.605a2.387 2.387 0 0 1-3.335-2.892L9.786 6.479a2.335 2.335 0 0 1 4.428-.001Z");
}
</style><path class="qh8-dh8on"/>`,
		"fallback": "coolicons:navigation-alt-fill-round",
	});
}

export default Component;
