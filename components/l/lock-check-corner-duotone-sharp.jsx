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
		"content": `<style>.e5kitebso {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12.122a4 4 0 0 0-1.832 1.046l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H4V9h16Z");
}

.ft5dv1b6b {
  fill: none;
}

.y884fffqu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.536 21H4V9h16v3M8 9V7a4 4 0 0 1 8 0v2m-1 9l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="e5kitebso"/><path class="y884fffqu"/></g>`,
		"fallback": "coolicons:lock-check-corner-duotone-sharp",
	});
}

export default Component;
