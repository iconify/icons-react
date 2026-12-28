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

.kd5ivh7_j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 17L12 9.5L8.5 9.5L8.5 11C8.5 11.5523 8.0523 12 7.5 12L3 12C2.4477 12 2 11.5523 2 11L2 3C2 2.4477 2.4477 2 3 2L18 2C18.5523 2 19 2.4477 19 3L19 17Z");
  stroke: none;
}

.o90xhzb0e {
  fill: currentColor;
  d: path("M12 16L22 16C22.5523 16 23 16.4477 23 17L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21L1 17C1 16.4477 1.4477 16 2 16Z");
  stroke: none;
}

.qoq008boh {
  d: path("M5.25 11L5.25 14M18 6L22 6M22 2.5L22 9.5");
}
</style><g class="gp_8x1bzb"><path class="kd5ivh7_j"/><path class="o90xhzb0e"/><path class="qoq008boh"/></g>`,
		"fallback": "keyline-icons:sewing-machine-sharp-duotone",
	});
}

export default Component;
