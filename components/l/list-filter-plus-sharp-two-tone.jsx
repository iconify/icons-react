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
		"content": `<style>.gfwg36z_l {
  stroke-opacity: 0.4;
  d: path("M1 7L15 7");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nc4_jrwqn {
  d: path("M5 13L19 13M9 19L15 19M20 4L20 10M17 7L23 7");
}
</style><g class="gp_8x1bzb"><path class="gfwg36z_l"/><path class="nc4_jrwqn"/></g>`,
		"fallback": "keyline-icons:list-filter-plus-sharp-two-tone",
	});
}

export default Component;
