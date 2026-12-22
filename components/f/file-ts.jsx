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
		"content": `<style>.p8px6u3hb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V5a2 2 0 0 1 2-2h6m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M6 15h4m-2 0v6m10-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}
</style><path class="p8px6u3hb"/>`,
		"fallback": "coolicons:file-ts",
	});
}

export default Component;
