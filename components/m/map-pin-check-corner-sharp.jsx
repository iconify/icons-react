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
		"content": `<style>.td7ansb_w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.716 20.806C6.754 18.749 3 14.844 3 10a7 7 0 1 1 14 0c0 .919-.135 1.804-.374 2.649M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m7 9l2 2l4-4");
}
</style><path class="td7ansb_w"/>`,
		"fallback": "coolicons:map-pin-check-corner-sharp",
	});
}

export default Component;
