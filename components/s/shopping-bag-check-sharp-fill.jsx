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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.j9k33pgan {
  fill: currentColor;
  d: path("M4 7L7 3L16.9999 3L20 7Z");
  stroke: none;
}

.oayhixsea {
  d: path("M4.0572 7L19.9428 7M15 10L15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11L9 10M11 21L4 21L4 7L7 3L16.9999 3L20 7L20 13M13.7071 18.7071L16 21L20.2929 16.7071");
}
</style><g class="gp_8x1bzb"><path class="j9k33pgan"/><path class="oayhixsea"/></g>`,
		"fallback": "keyline-icons:shopping-bag-check-sharp-fill",
	});
}

export default Component;
