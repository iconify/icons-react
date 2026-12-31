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
		"content": `<style>.fmp3gkbbq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m12 7l5 5h-5Z");
}

.ft5dv1b6b {
  fill: none;
}

.wp03ttb3d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 18l-2 2a4.243 4.243 0 0 1-6 0l-5-5a4.243 4.243 0 0 1 0-6l5-5a4.243 4.243 0 0 1 6 0l5 5a4.243 4.243 0 0 1 0 6zm-5-6V7l5 5Z");
}
</style><g class="ft5dv1b6b"><path class="fmp3gkbbq"/><path class="wp03ttb3d"/></g>`,
		"fallback": "coolicons:diamond-progress-quarter-duotone-round",
	});
}

export default Component;
