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
		"content": `<style>.e-mcgp3vx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H4V4h16v7.127M15 18h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.hw3cjnbnq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.127h-.975a4.004 4.004 0 0 0-4.791 2.508a1 1 0 0 1-.599.599a4 4 0 0 0-2.508 4.79V20H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="hw3cjnbnq"/><path class="e-mcgp3vx"/></g>`,
		"fallback": "coolicons:note-plus-corner-duotone-sharp",
	});
}

export default Component;
