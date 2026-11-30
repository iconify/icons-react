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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.h0qw0hbjp {
  d: path("M5.33301 12.2948C6.56791 10.9619 8.06021 10.076 9.63721 9.63721");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jjq4f7ble {
  d: path("M12.0176 19.4641H12.0177");
}

.no7r-xp7r {
  d: path("M2 8.69722C3.1345 7.47272 4.4137 6.49972 5.7783 5.77832");
}

.nx9b_s0ui {
  d: path("M8.66699 15.8931C10.5079 13.9061 13.4927 13.9061 15.3337 15.8931");
}

.svzon93lc {
  d: path("M8.23145 4.77559C12.9769 3.36469 18.2709 4.67189 22.0002 8.69719");
}

.za-t51bba {
  d: path("M12.8066 9.35132C14.9437 9.54832 17.0305 10.5295 18.6659 12.2947");
}
</style><g class="hntgybcog"><path class="nx9b_s0ui"/><path class="h0qw0hbjp"/><path class="za-t51bba"/><path class="no7r-xp7r"/><path class="svzon93lc"/><path class="jjq4f7ble"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:wi-fi-off-linear",
	});
}

export default Component;
