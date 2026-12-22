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
		"content": `<style>.bneyesi3n {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.331 2.485M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}

.ft5dv1b6b {
  fill: none;
}

.tyt4xobpq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 17v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.331 2.485l-.975.129a4.01 4.01 0 0 0-4.327 1.666a1 1 0 0 1-.599.42a4.01 4.01 0 0 0-2.911 5.015c.083.288.033.598-.137.845c-.14.202-.215.442-.216.688V21H8a4 4 0 0 1-4-4m14.9.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}
</style><g class="ft5dv1b6b"><path class="tyt4xobpq"/><path class="bneyesi3n"/></g>`,
		"fallback": "coolicons:house-star-corner-duotone-round",
	});
}

export default Component;
