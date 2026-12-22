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
		"content": `<style>.bvzbblvkt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 16c6-3 10 3 16 0V4C14 7 10 1 4 4Zm0 0v5m5-11l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.mcru0hh0u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 16V4c3-1.5 5.5-.75 8 0s5 1.5 8 0v12c-3 1.5-5.5.75-8 0s-5-1.5-8 0");
}
</style><g class="ft5dv1b6b"><path class="mcru0hh0u"/><path class="bvzbblvkt"/></g>`,
		"fallback": "coolicons:flag-check-duotone-round",
	});
}

export default Component;
