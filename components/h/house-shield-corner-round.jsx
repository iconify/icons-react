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
		"content": `<style>.v2e3ekhbz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4.04 4.04 0 0 1 1.216 1.925M18 15h2a1 1 0 0 1 1 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1a1 1 0 0 1 1-1z");
}
</style><path class="v2e3ekhbz"/>`,
		"fallback": "coolicons:house-shield-corner-round",
	});
}

export default Component;
