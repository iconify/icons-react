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
		"content": `<style>.wrdztkvmw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 6l7.103 2.368a.828.828 0 0 1 .108 1.526l-5.615 2.808a2 2 0 0 0-.894.894l-2.808 5.615a.828.828 0 0 1-1.526-.108L3.632 4.897a1 1 0 0 1 1.265-1.265z");
}
</style><path class="wrdztkvmw"/>`,
		"fallback": "coolicons:navigation-duocolor",
	});
}

export default Component;
