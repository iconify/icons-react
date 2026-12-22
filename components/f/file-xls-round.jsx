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
		"content": `<style>.zwscvfb7c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M3 15l4 6m0-6l-4 6m7-6v6h4m7-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}
</style><path class="zwscvfb7c"/>`,
		"fallback": "coolicons:file-xls-round",
	});
}

export default Component;
