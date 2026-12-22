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
		"content": `<style>.au-iowbtg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.127h-.978A4 4 0 0 0 18 11h-.018c-1.056 0-2.068.42-2.814 1.168l-3 3a4 4 0 0 0-1.041 3.857V20H4V4h16Z");
}

.dyv7wpb4i {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H4V4h16v7.127M15 18l3 3l3-3m-3 3v-6");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="au-iowbtg"/><path class="dyv7wpb4i"/></g>`,
		"fallback": "coolicons:note-download-corner-duotone-sharp",
	});
}

export default Component;
