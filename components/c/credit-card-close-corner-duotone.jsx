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
		"content": `<style>.d679q8cjg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v5.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2");
}

.ft5dv1b6b {
  fill: none;
}

.jp-n42ovk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 9h18M7 15h4m5 1l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="d679q8cjg"/><path class="jp-n42ovk"/></g>`,
		"fallback": "coolicons:credit-card-close-corner-duotone",
	});
}

export default Component;
