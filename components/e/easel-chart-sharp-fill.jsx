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

.gxu9yrb2v {
  d: path("M1 16L23 16M8 16L6.2862 21.7127M16 16L17.7138 21.7127M12 16L12 20");
}

.mbuxdzbib {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 2L20 2C20.5523 2 21 2.4477 21 3L21 16C21 16.5523 20.5523 17 20 17L4 17C3.4477 17 3 16.5523 3 16L3 3C3 2.4477 3.4477 2 4 2ZM7 13L9 13L9 9L7 9ZM11 13L13 13L13 7.5L11 7.5ZM15 13L17 13L17 6L15 6Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="mbuxdzbib"/><path class="gxu9yrb2v"/></g>`,
		"fallback": "keyline-icons:easel-chart-sharp-fill",
	});
}

export default Component;
