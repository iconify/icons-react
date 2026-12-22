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
		"content": `<style>.d65rs4zrx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 5v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5M3 3v4m18-4v4M3 5h18M7 12h10M7 16h10");
}
</style><path class="d65rs4zrx"/>`,
		"fallback": "coolicons:towel",
	});
}

export default Component;
