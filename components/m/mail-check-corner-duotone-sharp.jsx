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
		"content": `<style>.c-6argqoe {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v7M3 5l6 6h6l6-6m-6 13l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.r24nazb8j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.168 13.168l-.812.812a1 1 0 0 1-1.036.237A4.007 4.007 0 0 0 11.122 19H3V5h18v7c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129");
}
</style><g class="ft5dv1b6b"><path class="r24nazb8j"/><path class="c-6argqoe"/></g>`,
		"fallback": "coolicons:mail-check-corner-duotone-sharp",
	});
}

export default Component;
