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

.ep7nvdbyz {
  d: path("M8.11639 4.6608C8.22829 3.869 8.44789 3.3095 8.87869 2.8787C9.75739 2 11.1716 2 14 2H15C17.8284 2 19.2426 2 20.1213 2.8787C21 3.7574 21 5.1716 21 8V12");
}

.gk-55ugtv {
  d: path("M20.541 20.541C20.43 20.759 20.2923 20.9503 20.1213 21.1213C19.2426 22 17.8284 22 15 22H14C11.1716 22 9.7574 22 8.8787 21.1213C8 20.2426 8 18.8284 8 16V8");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kk233cmes {
  d: path("M3 14V14.5C3 16.857 3 18.0355 3.7322 18.7678C4.4645 19.5 5.643 19.5 8 19.5H8.1411");
}

.lp_hvkb6v {
  d: path("M21 16C21 16.5669 21 17.077 20.9929 17.5373");
}

.pltrc5bnc {
  d: path("M7.95563 4.5C7.97043 4.5 7.98523 4.5 8.00003 4.5H8.14113");
}

.snvy73eee {
  d: path("M14.5 11.0444V8");
}

.t0vla1ymd {
  d: path("M14.5 16V14.5");
}

.w0ldfcc6j {
  d: path("M12.9778 9.5222L14.5 8L17 10.5");
}

.ya-euy89b {
  d: path("M3 10.0001V9.5001C3 7.1431 3 5.9646 3.7322 5.2323C3.9893 4.9753 4.3014 4.8085 4.7001 4.7002");
}
</style><g class="hntgybcog"><path class="lp_hvkb6v"/><path class="gk-55ugtv"/><path class="ep7nvdbyz"/><path class="kk233cmes"/><path class="ya-euy89b"/><path class="pltrc5bnc"/><path class="t0vla1ymd"/><path class="snvy73eee"/><path class="w0ldfcc6j"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:screen-share-off-broken",
	});
}

export default Component;
