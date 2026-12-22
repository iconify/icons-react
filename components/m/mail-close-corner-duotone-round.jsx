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
		"content": `<style>.as0k5mbst {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 16.019V19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3.12a4 4 0 0 0-1-.12h-3.98A4 4 0 0 0 12 16.019");
}

.ft5dv1b6b {
  fill: none;
}

.p832p3z9e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M4 7l3 3c.64.64 1.72 1 3 1h4c1.28 0 2.36-.36 3-1l3-3m-4 9l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="as0k5mbst"/><path class="p832p3z9e"/></g>`,
		"fallback": "coolicons:mail-close-corner-duotone-round",
	});
}

export default Component;
