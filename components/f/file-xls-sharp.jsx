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
		"content": `<style>.m83nq0buk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M3 15l4 6m0-6l-4 6m7-6v6h4m7-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}
</style><path class="m83nq0buk"/>`,
		"fallback": "coolicons:file-xls-sharp",
	});
}

export default Component;
