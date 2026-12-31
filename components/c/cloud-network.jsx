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
		"content": `<style>.qok2cmbds {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.667 11a2.667 2.667 0 0 1 0-5.333C10 1.667 16 2.333 16 7a2 2 0 1 1 0 4ZM4 20a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M5 19v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2m-7-8v8");
}
</style><path class="qok2cmbds"/>`,
		"fallback": "coolicons:cloud-network",
	});
}

export default Component;
