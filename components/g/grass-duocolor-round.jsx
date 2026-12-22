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
		"content": `<style>.bkyrjbcwe {
  d: path("M6 20q0-6-3-9m7 9c0-7-1-12-4-15m8 15c0-8 0-13 3-16m1 16c0-5 1-9 3-11");
}

.lp-9_abfj {
  stroke-opacity: 0.4;
  d: path("M3 20h18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lp-9_abfj"/><path class="bkyrjbcwe"/></g>`,
		"fallback": "coolicons:grass-duocolor-round",
	});
}

export default Component;
