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
		"content": `<style>.b18-lkcxa {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.536 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 9h16M8 3v2m8-2v2m-1 13l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.lvkeei57i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 7v5.122a4 4 0 0 0-1.832 1.046l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2");
}
</style><g class="ft5dv1b6b"><path class="lvkeei57i"/><path class="b18-lkcxa"/></g>`,
		"fallback": "coolicons:calendar-check-corner-duotone",
	});
}

export default Component;
