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
		"content": `<style>.b-4s24b5h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18Zm-8.645 5a3.99 3.99 0 0 0-1.228 4.021V20H3v-6h9.355Z");
}

.fmw407byr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8.127 16H3v-6h9.355M7 7zm0 10zm8 1l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="b-4s24b5h"/><path class="fmw407byr"/></g>`,
		"fallback": "coolicons:server-check-corner-duotone-sharp",
	});
}

export default Component;
