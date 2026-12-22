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
		"content": `<style>.buzxqbbzl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4M4 9h16M8 3v2m8-2v2m-1 12h6");
}

.ft5dv1b6b {
  fill: none;
}

.ywjjb88qv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 9v4h-5a3.998 3.998 0 0 0-2.645 7v1H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="ywjjb88qv"/><path class="buzxqbbzl"/></g>`,
		"fallback": "coolicons:calendar-minus-corner-duotone-round",
	});
}

export default Component;
