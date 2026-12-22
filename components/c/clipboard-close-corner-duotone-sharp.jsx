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

.k5-_phbts {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h7m7-9V5h-4M9 5V3h6v2M9 5v2h6V5m1 11l4 4m0-4l-4 4");
}

.zs_rr5-qs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 12h-2.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H5V5h14Z");
}
</style><g class="ft5dv1b6b"><path class="zs_rr5-qs"/><path class="k5-_phbts"/></g>`,
		"fallback": "coolicons:clipboard-close-corner-duotone-sharp",
	});
}

export default Component;
