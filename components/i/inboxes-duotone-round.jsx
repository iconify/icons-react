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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.r87shmbob {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 9l1-3c.5-1.5 1.5-3 3-3h10c1.5 0 2.5 1.5 3 3l1 3v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm0 0h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3M3 15h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3");
}

.wv4uppbip {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 9h3c1.041 0 2.236.237 3 1s1.959 1 3 1s2.236-.237 3-1s1.959-1 3-1h3v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="wv4uppbip"/><path class="r87shmbob"/></g>`,
		"fallback": "coolicons:inboxes-duotone-round",
	});
}

export default Component;
