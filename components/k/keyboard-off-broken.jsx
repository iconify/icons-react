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

.c3qtvxcts {
  d: path("M15 9H15.0001");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.iqt49vj5m {
  d: path("M18 12H18.0001");
}

.ja2ob8brj {
  d: path("M7 16H16");
}

.jjkp48bku {
  d: path("M6 12H6.0001");
}

.kfqfpvrzj {
  d: path("M9 12H9.0001");
}

.l57fr5b5v {
  d: path("M18.9305 18.9305C18.168 19 17.2143 19 16 19H8C5.1716 19 3.7574 19 2.8787 18.1213C2 17.2426 2 15.8284 2 13V11C2 8.17156 2 6.75736 2.8787 5.87866C3.3801 5.37716 4.056 5.16196 5.0695 5.06946");
}

.lpwg62b2j {
  d: path("M18 9H18.0001");
}

.n97b1gbxf {
  d: path("M16 5C18.8284 5 20.2426 5 21.1213 5.8787C22 6.7574 22 8.1716 22 11V13C22 15.5804 22 16.9837 21.3328 17.8772");
}

.ux7dphlfl {
  d: path("M6 9H6.0001");
}

.yor2wj04e {
  d: path("M8.45557 5H12");
}
</style><g class="hntgybcog"><path class="n97b1gbxf"/><path class="l57fr5b5v"/><path class="yor2wj04e"/><path class="ja2ob8brj"/><path class="ux7dphlfl"/><path class="c3qtvxcts"/><path class="lpwg62b2j"/><path class="iqt49vj5m"/><path class="kfqfpvrzj"/><path class="jjkp48bku"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:keyboard-off-broken",
	});
}

export default Component;
