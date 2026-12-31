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
		"content": `<style>.c0e5hsbto {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m10 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m0-14C11 2.5 6 2.5 4 6c3 2 8 2 10-2m0 0c-2 4-7 6-7 11m7-11c0 4 3 6 3 11");
}

.ft5dv1b6b {
  fill: none;
}

.y2owk3bij {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 4C12 8 7 8 4 6c2-3.5 7-3.5 10-2M4 18a3 3 0 1 1 6 0a3 3 0 0 1-6 0m10 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}
</style><g class="ft5dv1b6b"><path class="y2owk3bij"/><path class="c0e5hsbto"/></g>`,
		"fallback": "coolicons:cherry-duotone-sharp",
	});
}

export default Component;
