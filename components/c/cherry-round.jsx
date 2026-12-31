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
		"content": `<style>.x7pbkkbyu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m10 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m0-14C11 2.5 6 2.5 4 6c3 2 8 2 10-2m0 0c-2 4-7 6-7 11m7-11c0 4 3 6 3 11");
}
</style><path class="x7pbkkbyu"/>`,
		"fallback": "coolicons:cherry-round",
	});
}

export default Component;
