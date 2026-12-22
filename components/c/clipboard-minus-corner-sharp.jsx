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
		"content": `<style>.be0xo9bdj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h7.355M19 13V5h-4M9 5V3h6v2M9 5v2h6V5m0 12h6");
}
</style><path class="be0xo9bdj"/>`,
		"fallback": "coolicons:clipboard-minus-corner-sharp",
	});
}

export default Component;
