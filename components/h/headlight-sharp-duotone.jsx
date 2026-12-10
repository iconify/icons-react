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

.jzs5wabhn {
  d: path("M1 7L9 7M1 12L9 12M1 17L9 17");
}

.tuf25mble {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 12L11 4C11 3.4477 11.4477 3 12 3L14 3C18.9706 3 23 7.0294 23 12C23 16.9706 18.9706 21 14 21L12 21C11.4477 21 11 20.5523 11 20Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="tuf25mble"/><path class="jzs5wabhn"/></g>`,
		"fallback": "keyline-icons:headlight-sharp-duotone",
	});
}

export default Component;
