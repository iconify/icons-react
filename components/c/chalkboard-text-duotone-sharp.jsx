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

.p2yf1hb5a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 17H3V3h18v7M7 8h7m-7 4h3m4 7l5-5l2 2l-5 5Z");
}

.z809gibqr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 3v7.127h-.975a4 4 0 0 0-3.857 1.041l-5 5a4 4 0 0 0-.633.82V16h-.408v1H3V3Zm-2 11l2 2l-5 5l-2-2Z");
}
</style><g class="ft5dv1b6b"><path class="z809gibqr"/><path class="p2yf1hb5a"/></g>`,
		"fallback": "coolicons:chalkboard-text-duotone-sharp",
	});
}

export default Component;
