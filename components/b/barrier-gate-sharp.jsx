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
		"content": `<style>.gyhbz7bgb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L7 3L7 21L3 21ZM1 21L9 21M7 8L22 8L22 13L7 13M10.65 13L13.15 8M15.65 13L18.15 8");
}
</style><path class="gyhbz7bgb"/>`,
		"fallback": "keyline-icons:barrier-gate-sharp",
	});
}

export default Component;
