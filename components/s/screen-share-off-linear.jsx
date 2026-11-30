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

.e32mohbwo {
  d: path("M8 8V16C8 18.8284 8 20.2426 8.8787 21.1213C9.7574 22 11.1716 22 14 22H15C17.8284 22 19.2426 22 20.1213 21.1213C20.2923 20.9503 20.43 20.759 20.541 20.541");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.lk2hwubim {
  d: path("M4.7001 4.7002C4.3014 4.8085 3.9893 4.9753 3.7322 5.2323C3 5.9646 3 7.1431 3 9.5001V14.5001C3 16.8571 3 18.0356 3.7322 18.7679C4.4645 19.5001 5.643 19.5001 8 19.5001H8.1411");
}

.snvy73eee {
  d: path("M14.5 11.0444V8");
}

.so5nxpb8m {
  d: path("M8.14113 4.5H8.00003C7.98523 4.5 7.97043 4.5 7.95563 4.5");
}

.t0vla1ymd {
  d: path("M14.5 16V14.5");
}

.to2uo9m5n {
  d: path("M20.9929 17.5373C21 17.077 21 16.5669 21 16V8C21 5.1716 21 3.7574 20.1213 2.8787C19.2426 2 17.8284 2 15 2H14C11.1716 2 9.75739 2 8.87869 2.8787C8.44789 3.3095 8.22829 3.869 8.11639 4.6608");
}

.w0ldfcc6j {
  d: path("M12.9778 9.5222L14.5 8L17 10.5");
}
</style><g class="hntgybcog"><path class="e32mohbwo"/><path class="to2uo9m5n"/><path class="so5nxpb8m"/><path class="lk2hwubim"/><path class="t0vla1ymd"/><path class="snvy73eee"/><path class="w0ldfcc6j"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:screen-share-off-linear",
	});
}

export default Component;
