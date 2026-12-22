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
		"content": `<style>.dek5o1skf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H4V4h16v8m-5 6l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.lqaqblwiq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12.122a4 4 0 0 0-1.832 1.046l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-5.193 4.803V20H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="lqaqblwiq"/><path class="dek5o1skf"/></g>`,
		"fallback": "coolicons:note-check-corner-duotone-sharp",
	});
}

export default Component;
