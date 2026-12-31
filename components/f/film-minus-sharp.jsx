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
		"content": `<style>.y1ve6z5pv {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 12L20 12L20 21L2 21L2 3L10 3M7 3L7 21M15 12L15 21M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M15 4L23 4");
}
</style><path class="y1ve6z5pv"/>`,
		"fallback": "keyline-icons:film-minus-sharp",
	});
}

export default Component;
