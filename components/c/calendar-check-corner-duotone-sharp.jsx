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
		"content": `<style>.c2s2z4opy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.536 21H4V5h16v7M4 9h16M8 3v2m8-2v2m-1 13l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.rlbw8gi0q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12.122a4 4 0 0 0-1.832 1.046l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H4V5h16Z");
}
</style><g class="ft5dv1b6b"><path class="rlbw8gi0q"/><path class="c2s2z4opy"/></g>`,
		"fallback": "coolicons:calendar-check-corner-duotone-sharp",
	});
}

export default Component;
