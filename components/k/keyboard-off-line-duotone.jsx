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

.bcnydnbco {
  d: path("M9 12H9.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ou94iybno {
  d: path("M6 9H6.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.spsku9bbl {
  d: path("M18 12H18.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.v8er7sbsr {
  d: path("M6 12H6.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.w4dy4jqyc {
  d: path("M5.0695 5.06952C4.056 5.16202 3.3801 5.37722 2.8787 5.87872C2 6.75742 2 8.17162 2 11V13C2 15.8284 2 17.2426 2.8787 18.1213C3.7574 19 5.1716 19 8 19H16C17.2143 19 18.168 19 18.9305 18.9305M21.3323 17.8772C21.9995 16.9837 21.9995 15.5804 21.9995 13V11C21.9995 8.1716 21.9995 6.7574 21.1208 5.8787C20.2421 5 18.8279 5 15.9995 5H8.45508M7 16H16");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.wjd-7hbsg {
  d: path("M18 9H18.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.yf7_-rbph {
  d: path("M15 9H15.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="ou94iybno"/><path class="yf7_-rbph"/><path class="wjd-7hbsg"/><path class="spsku9bbl"/><path class="bcnydnbco"/><path class="v8er7sbsr"/><path class="w4dy4jqyc"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:keyboard-off-line-duotone",
	});
}

export default Component;
