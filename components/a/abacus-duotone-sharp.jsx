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
		"content": `<style>.b_i84ylff {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 3v18M20 3v18M3 21h18M4 7h16M4 15h16M8 5v2m0 0v2m4-4v2m0 0v2m0 4v2m0 0v2m4-4v2m0 0v2");
}
</style><path class="b_i84ylff"/>`,
		"fallback": "coolicons:abacus-duotone-sharp",
	});
}

export default Component;
