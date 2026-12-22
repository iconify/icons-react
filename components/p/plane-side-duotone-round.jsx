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

.m5ql47bqd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 10h11a2 2 0 1 1 0 4h-4l-4.707 4.707a1 1 0 0 1-.707.293H9a.677.677 0 0 1-.629-.928L10 14H5.802a1 1 0 0 1-.976-.783L3.217 5.976A.803.803 0 0 1 4 5h.434c.351 0 .677.184.857.485Z");
}

.pj1e25b6o {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 10h11a2 2 0 1 1 0 4h-4l-4.707 4.707a1 1 0 0 1-.707.293H9a.677.677 0 0 1-.629-.928L10 14H5.802a1 1 0 0 1-.976-.783l-1.61-7.24A.802.802 0 0 1 4 5h.434a1 1 0 0 1 .857.486z");
}
</style><g class="ft5dv1b6b"><path class="m5ql47bqd"/><path class="pj1e25b6o"/></g>`,
		"fallback": "coolicons:plane-side-duotone-round",
	});
}

export default Component;
