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
		"content": `<style>.fx38fz2eg {
  d: path("M8 10.5H13");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.lxt05n0ku {
  d: path("M15.7998 19.9H19.9998");
}

.o4otx_0us {
  d: path("M17.9004 17.8V22");
}

.t-007b-3c {
  d: path("M8 7H16");
}

.vk000ackb {
  d: path("M20 15.4521V12");
}

.w86jn4ojp {
  d: path("M15.3149 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}

.wchgk1h3j {
  d: path("M10 22C7.1716 22 5.7574 22 4.8787 21.1213C4 20.2426 4 18.8284 4 16V8C4 5.1716 4 3.7574 4.8787 2.8787C5.7574 2 7.1716 2 10 2H14C16.8284 2 18.2426 2 19.1213 2.8787C20 3.7574 20 5.1716 20 8");
}
</style><g class="hntgybcog"><path class="w86jn4ojp"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="wchgk1h3j"/><path class="vk000ackb"/><path class="lxt05n0ku"/><path class="o4otx_0us"/></g>`,
		"fallback": "solar:book-plus-broken",
	});
}

export default Component;
