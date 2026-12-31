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
		"content": `<style>.ecfyu09lv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.127M4 9h16M8 3v2m8-2v2m-1 13l3 3l3-3m-3 3v-6");
}

.ft5dv1b6b {
  fill: none;
}

.p43es4nhw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 7v4.127h-.978A4 4 0 0 0 18 11h-.018c-1.056 0-2.068.42-2.814 1.168l-3 3a4.01 4.01 0 0 0-.633 4.844V21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2");
}
</style><g class="ft5dv1b6b"><path class="p43es4nhw"/><path class="ecfyu09lv"/></g>`,
		"fallback": "coolicons:calendar-download-corner-duotone",
	});
}

export default Component;
