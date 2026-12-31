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

.uaf0h2t2y {
  d: path("M12 17L12 21M7 21L17 21M15 6L22 6M18.7071 2.7071L22 6L18.7071 9.2929");
}

.ux7lehbyd {
  fill: currentColor;
  d: path("M23 12L23 17C23 17.5523 22.5523 18 22 18L2 18C1.4477 18 1 17.5523 1 17L1 3C1 2.4477 1.4477 2 2 2L13 2L13 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ux7lehbyd"/><path class="uaf0h2t2y"/></g>`,
		"fallback": "keyline-icons:monitor-2-arrow-right-sharp-fill",
	});
}

export default Component;
