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
		"content": `<style>.quogo6jbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 7V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3c0 2 3 3 3 6v5a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-5c0-3 3-4 3-6m0 0h4m-7 7h10");
}
</style><path class="quogo6jbs"/>`,
		"fallback": "coolicons:bottle-round",
	});
}

export default Component;
