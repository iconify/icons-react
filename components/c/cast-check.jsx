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
		"content": `<style>.dno4_nblm {
  fill: currentColor;
  d: path("M3 20C3 20.5523 2.5523 21 2 21C1.4477 21 1 20.5523 1 20C1 19.4477 1.4477 19 2 19C2.5523 19 3 19.4477 3 20Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rau50pbvq {
  d: path("M2 8L2 7C2 5.3431 3.3432 4 5 4L12 4M22 14L22 17C22 18.6569 20.6569 20 19 20L14 20M2 16C4.2091 16 6 17.7909 6 20M2 12C6.4183 12 10 15.5817 10 20M16 7L18 9L22 5");
}
</style><g class="nrj6p8qat"><path class="rau50pbvq"/><path class="dno4_nblm"/></g>`,
		"fallback": "keyline-icons:cast-check",
	});
}

export default Component;
