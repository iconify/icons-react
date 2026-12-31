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
		"content": `<style>.d5r8jxbsh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 9a6 6 0 0 1 6-6c5 0 4.5 7 9 7a3 3 0 0 1 3 3v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 5h18M8 14v3m4-3v3m4-3v3");
}

.ft5dv1b6b {
  fill: none;
}

.h9vxw4b2u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 9a6 6 0 0 1 6-6c5 0 4.5 7 9 7a3 3 0 0 1 3 3v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}
</style><g class="ft5dv1b6b"><path class="h9vxw4b2u"/><path class="d5r8jxbsh"/></g>`,
		"fallback": "coolicons:piano-duotone",
	});
}

export default Component;
