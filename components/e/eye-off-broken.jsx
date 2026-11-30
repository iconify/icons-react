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

.cx_jxrbhr {
  d: path("M17.9983 17.9983C16.4298 19.1471 14.4428 20 12 20C7.8181 20 4.972 17.5004 3.2749 15.2957C2.425 14.1915 2 13.6394 2 12C2 10.3606 2.425 9.80851 3.2749 8.70431C3.7561 8.07911 4.3297 7.43031 5 6.82141");
}

.h4ra_n5pi {
  d: path("M12.4961 9.04089C13.7552 9.25059 14.749 10.2444 14.9587 11.5035");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ujum68o8v {
  d: path("M14.1213 14.1213C13.5785 14.6642 12.8285 15 12 15C10.3431 15 9 13.6569 9 12C9 11.1715 9.3358 10.4215 9.8787 9.87869");
}

.yklzpyzvk {
  d: path("M9 4.4596C9.9115 4.1697 10.9104 4 12 4C16.1819 4 19.028 6.4996 20.7251 8.7043C21.575 9.8085 22 10.3606 22 12C22 13.6394 21.575 14.1915 20.7251 15.2957C20.4535 15.6486 20.1524 16.009 19.8211 16.3655");
}
</style><g class="hntgybcog"><path class="yklzpyzvk"/><path class="cx_jxrbhr"/><path class="ujum68o8v"/><path class="h4ra_n5pi"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:eye-off-broken",
	});
}

export default Component;
