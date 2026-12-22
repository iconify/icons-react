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
		"content": `<style>.tv28f0b5l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10V7a4 4 0 0 1 4-4h4m6 6v1m-6-7l6 6m-6-6v4a2 2 0 0 0 2 2h4m-9 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Zm-6 6a1 1 0 1 1 2 0a1 1 0 0 1-2 0m14 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0M4 15h6m4 0h6M5 20c0-3 2-5 5-5m9 5c0-3-2-5-5-5");
}
</style><path class="tv28f0b5l"/>`,
		"fallback": "coolicons:file-vector-round",
	});
}

export default Component;
