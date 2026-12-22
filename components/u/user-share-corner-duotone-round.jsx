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
		"content": `<style>.fri1x6b7w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-1.89 13.044A4 4 0 0 0 11 21H3a5.998 5.998 0 0 1 9.217-5.065l-.513.806l-.02.04Z");
}

.ft5dv1b6b {
  fill: none;
}

.rfhg29pal {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 9.217-5.065M17 15h4v4m0-4l-6 6");
}
</style><g class="ft5dv1b6b"><path class="fri1x6b7w"/><path class="rfhg29pal"/></g>`,
		"fallback": "coolicons:user-share-corner-duotone-round",
	});
}

export default Component;
