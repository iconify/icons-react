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

.d56p23caw {
  d: path("M8 19V20C8 21.1046 8.8954 22 10 22C11.1046 22 12 21.1046 12 20C12 20 12 17.5621 12 16");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.o-_1eccsv {
  d: path("M6.7417 3.2859C8.1471 2.4683 9.7809 2 11.524 2H12.4764C17.7362 2 22.0002 6.264 22.0002 11.5238C22.0002 11.7868 21.787 12 21.524 12H15.4558");
}

.p3_2fhgwc {
  d: path("M12 12.0001H2.4762C2.2132 12.0001 2 11.7869 2 11.5239C2 8.89395 3.066 6.51295 4.7895 4.78955");
}

.pnx54ub2m {
  d: path("M16.9146 12C16.6355 9.2887 15.5545 2 12.0003 2C10.4518 2 9.3728 3.3836 8.625 5.1693");
}

.uunk74blu {
  d: path("M7.79054 7.79053C7.39554 9.41873 7.18764 11.0128 7.08594 12");
}
</style><g class="hntgybcog"><path class="d56p23caw"/><path class="o-_1eccsv"/><path class="p3_2fhgwc"/><path class="pnx54ub2m"/><path class="uunk74blu"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:umbrella-off-broken",
	});
}

export default Component;
