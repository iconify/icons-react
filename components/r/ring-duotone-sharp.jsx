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
		"content": `<style>.fijgnpk4x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15 3l2 2l-5 4l-5-4l2-2Z");
}

.ft5dv1b6b {
  fill: none;
}

.gfs6qopss {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 15a6 6 0 1 0 12 0a6 6 0 0 0-12 0M9 3h6l2 2l-5 4l-5-4z");
}
</style><g class="ft5dv1b6b"><path class="fijgnpk4x"/><path class="gfs6qopss"/></g>`,
		"fallback": "coolicons:ring-duotone-sharp",
	});
}

export default Component;
