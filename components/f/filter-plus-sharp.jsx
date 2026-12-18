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
		"content": `<style>.h39yzrh8n {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM19.5 12.5L19.5 13.5L19.5 18.5L19.5 19.5M16 16L17 16L22 16L23 16");
}
</style><path class="h39yzrh8n"/>`,
		"fallback": "keyline-icons:filter-plus-sharp",
	});
}

export default Component;
