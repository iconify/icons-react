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
		"content": `<style>.gj_6bpb-k {
  d: path("M10.75 8.75H21.965");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k6lg2pyns {
  d: path("M7 3.785V2.25");
}

.tfg-0hbdh {
  d: path("M17.8438 21.6629C19.2306 21.5429 20.1494 21.2574 20.8284 20.5784C22 19.4069 22 17.5212 22 13.75V11.75C22 7.9788 22 6.0931 20.8284 4.9216C19.6569 3.75 17.7712 3.75 14 3.75H10C6.2288 3.75 4.3431 3.75 3.1716 4.9216C2 6.0931 2 7.9788 2 11.75V13.75C2 17.5212 2 19.4069 3.1716 20.5784C4.3431 21.75 6.2288 21.75 10 21.75H14C14.0829 21.75 14.1648 21.75 14.2459 21.75");
}

.vx9_11fbh {
  d: path("M2.03516 8.75H5.87496");
}

.y8iy07bqv {
  d: path("M17 3.785V2.25");
}

.zims0_bnn {
  d: path("M10 17.25L12 15.25M12 15.25L14 13.25M12 15.25L14 17.25M12 15.25L10 13.25");
}
</style><g class="hntgybcog"><path class="tfg-0hbdh"/><path class="vx9_11fbh"/><path class="gj_6bpb-k"/><path class="k6lg2pyns"/><path class="y8iy07bqv"/><path class="zims0_bnn"/></g>`,
		"fallback": "solar:calendar-x-broken",
	});
}

export default Component;
