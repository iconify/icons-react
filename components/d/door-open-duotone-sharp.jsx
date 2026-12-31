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
		"content": `<style>.bx0um2bgk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 3v18H6V5Z");
}

.ft5dv1b6b {
  fill: none;
}

.fyqw3ibuu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 5l8-2v18H6zM3 21h11m4 0h3M14 5h4v16m-8-9h.01");
}
</style><g class="ft5dv1b6b"><path class="bx0um2bgk"/><path class="fyqw3ibuu"/></g>`,
		"fallback": "coolicons:door-open-duotone-sharp",
	});
}

export default Component;
