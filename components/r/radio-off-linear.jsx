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

.c8o5ide4q {
  d: path("M13 17H17");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ikcq6jtqp {
  d: path("M9 9H7C5.8954 9 5 9.8954 5 11C5 12.1046 5.8954 13 7 13H13");
}

.nr_1kralt {
  d: path("M8.50977 5.0542L15 2");
}

.rvlvwcc2a {
  d: path("M9 17C9 17.8284 8.3284 18.5 7.5 18.5C6.6716 18.5 6 17.8284 6 17C6 16.1716 6.6716 15.5 7.5 15.5C8.3284 15.5 9 16.1716 9 17Z");
}

.sb_lor42n {
  d: path("M21.8526 18.3969C22.0001 17.3066 22.0001 15.8901 22.0001 14C22.0001 10.2288 22.0001 8.3431 20.8285 7.1716C19.657 6 17.7713 6 14.0001 6H10.0001C9.81411 6 9.63281 6 9.45581 6.0001");
}

.st2mgfpil {
  d: path("M16.4556 13H17C18.1046 13 19 12.1046 19 11C19 9.8954 18.1046 9 17 9H12.4556");
}

.wuzhbt7pm {
  d: path("M6.0927 6.09277C4.7413 6.21597 3.8402 6.50307 3.1716 7.17167C2 8.34317 2 10.2289 2 14.0001C2 17.7713 2 19.657 3.1716 20.8285C4.3431 22.0001 6.2288 22.0001 10 22.0001H14C17.7712 22.0001 19.6569 22.0001 20.8284 20.8285");
}
</style><g class="hntgybcog"><path class="wuzhbt7pm"/><path class="sb_lor42n"/><path class="ikcq6jtqp"/><path class="st2mgfpil"/><path class="rvlvwcc2a"/><path class="c8o5ide4q"/><path class="nr_1kralt"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:radio-off-linear",
	});
}

export default Component;
