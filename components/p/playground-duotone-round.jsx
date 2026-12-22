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
		"content": `<style>.izjrqqf0w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3v18M9 3v18M3 9h6m-6 4h6m-6 4h6M9 5c5 0 5 4 6 8s1 8 6 8");
}
</style><path class="izjrqqf0w"/>`,
		"fallback": "coolicons:playground-duotone-round",
	});
}

export default Component;
