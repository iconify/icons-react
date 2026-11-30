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

.mhr0nmb5e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L20 2C20.5523 2 21 2.4477 21 3L21 16C21 16.5523 20.5523 17 20 17L4 17C3.4477 17 3 16.5523 3 16L3 3C3 2.4477 3.4477 2 4 2Z");
  stroke: none;
}

.o_ska7wlo {
  fill: currentColor;
  d: path("M7 13L7 9L9 9L9 13ZM11 13L11 7.5L13 7.5L13 13ZM15 13L15 6L17 6L17 13Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mhr0nmb5e"/><path class="gxu9yrb2v"/><path class="o_ska7wlo"/></g>`,
		"fallback": "keyline-icons:easel-chart-sharp-duotone",
	});
}

export default Component;
