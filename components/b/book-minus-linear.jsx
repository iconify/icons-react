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

.h9cugtbys {
  d: path("M19.9976 17.1C20 16.7591 20 16.3932 20 16V8C20 5.1716 20 3.7574 19.1213 2.8787C18.2426 2 16.8284 2 14 2H10C7.1716 2 5.7574 2 4.8787 2.8787C4 3.7574 4 5.1716 4 8V16C4 18.8284 4 20.2426 4.8787 21.1213C5.7574 22 7.1716 22 10 22H13.1808");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.rvuaaubrl {
  d: path("M15.7998 20.25H19.9998");
}

.t-007b-3c {
  d: path("M8 7H16");
}

.zh1dnvl0g {
  d: path("M19.8978 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}
</style><g class="hntgybcog"><path class="h9cugtbys"/><path class="zh1dnvl0g"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="rvuaaubrl"/></g>`,
		"fallback": "solar:book-minus-linear",
	});
}

export default Component;
