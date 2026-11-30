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

.ivsxmcc_r {
  d: path("M4 3L20 3L20 16L4 16ZM1 16L23 16M8 16L6.2862 21.7127M16 16L17.7138 21.7127M12 16L12 20M8 13L8 9M12 13L12 7.5M16 13L16 6");
}

.mhr0nmb5e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L20 2C20.5523 2 21 2.4477 21 3L21 16C21 16.5523 20.5523 17 20 17L4 17C3.4477 17 3 16.5523 3 16L3 3C3 2.4477 3.4477 2 4 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mhr0nmb5e"/><path class="ivsxmcc_r"/></g>`,
		"fallback": "keyline-icons:easel-chart-sharp-two-tone",
	});
}

export default Component;
