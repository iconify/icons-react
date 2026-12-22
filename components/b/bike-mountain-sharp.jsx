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
		"content": `<style>.u6u7wyshu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 18a3 3 0 0 1 6 0m0 0a3 3 0 0 1-6 0m12 0a3 3 0 0 1 6 0m0 0a3 3 0 0 1-6 0m-9-3l2-2l7-1l-4 6H9m-2-8l1 3m10 2l-3-3v-2M4 10h4m7 0h4M5 6l3-3l4 4l3-3l2 2");
}
</style><path class="u6u7wyshu"/>`,
		"fallback": "coolicons:bike-mountain-sharp",
	});
}

export default Component;
