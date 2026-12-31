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
		"content": `<style>.e7cy9lbtu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 15h18v4H3Zm5 0v4m5-14c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3m6-6c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3");
}

.ft5dv1b6b {
  fill: none;
}

.xzcd-9big {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 15h18v4H3Z");
}
</style><g class="ft5dv1b6b"><path class="xzcd-9big"/><path class="e7cy9lbtu"/></g>`,
		"fallback": "coolicons:cigarette-duotone-sharp",
	});
}

export default Component;
