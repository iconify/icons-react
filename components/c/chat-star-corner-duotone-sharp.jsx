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
		"content": `<style>.e77f84beb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.014 17H7l-4 4V3h18v8.837h-.988a4 4 0 0 0-5.35 1.249a1 1 0 0 1-.599.419A4 4 0 0 0 11.014 17m7.886.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.ft5dv1b6b {
  fill: none;
}

.v2c_pgbyq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H7l-4 4V3h18v8.837M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="ft5dv1b6b"><path class="e77f84beb"/><path class="v2c_pgbyq"/></g>`,
		"fallback": "coolicons:chat-star-corner-duotone-sharp",
	});
}

export default Component;
