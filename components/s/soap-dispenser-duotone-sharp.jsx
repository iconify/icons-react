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
		"content": `<style>.ccz-miv-r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 9V7h4v2h3v12H7V9Z");
}

.ft5dv1b6b {
  fill: none;
}

.jz4o9ub8z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 9h10v12H7Zm3 0V7h4v2m-2-2V3M9 3h6v2");
}
</style><g class="ft5dv1b6b"><path class="ccz-miv-r"/><path class="jz4o9ub8z"/></g>`,
		"fallback": "coolicons:soap-dispenser-duotone-sharp",
	});
}

export default Component;
