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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qgwj96b7r {
  fill: currentColor;
  d: path("M10.5 1L15 1C15.5523 1 16 1.4477 16 2L16 10C16 10.5523 15.5523 11 15 11L6 11C3.2386 11 1 8.7614 1 6C1 3.2386 3.2386 1 6 1Z");
  stroke: none;
}

.xhxsb69rx {
  stroke-opacity: 0.4;
  d: path("M15 3.5L19 3.5L19 8.5L15 8.5M19 6L23 6M7 10L5 19L10 19L11 10M10.5556 14L14 14M7.5 19C7.5 21 6 22 4 22L1 22");
}
</style><g class="gp_8x1bzb"><path class="xhxsb69rx"/><path class="qgwj96b7r"/></g>`,
		"fallback": "keyline-icons:drill-sharp-duotone",
	});
}

export default Component;
