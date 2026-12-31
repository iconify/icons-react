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
		"content": `<style>.h40-vv-qk {
  d: path("M16 7L18 9L22 5");
}

.n4uolibjk {
  d: path("M2 16C4.2091 16 6 17.791 6 20M2 12C6.4183 12 10 15.582 10 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o0ws3twsn {
  fill: currentColor;
  d: path("M3 20C3 20.552 2.5523 21 2 21C1.4477 21 1 20.552 1 20C1 19.448 1.4477 19 2 19C2.5523 19 3 19.448 3 20Z");
  stroke: none;
}

.v74q_-blu {
  stroke-opacity: 0.4;
  d: path("M2 8L2 7C2 5.343 3.3432 4 5 4L12 4M22 14L22 17C22 18.657 20.6569 20 19 20L14 20");
}
</style><g class="nrj6p8qat"><path class="v74q_-blu"/><path class="n4uolibjk"/><path class="o0ws3twsn"/><path class="h40-vv-qk"/></g>`,
		"fallback": "keyline-icons:cast-check-two-tone",
	});
}

export default Component;
