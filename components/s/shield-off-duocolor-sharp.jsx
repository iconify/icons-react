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
		"content": `<style>.lmxlbqbeq {
  stroke-opacity: 0.4;
  d: path("m3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xckdw2bce {
  d: path("M10.82 3.82Q11.41 3.442 12 3q4 3 8 3v4c0 .958-.106 1.855-.305 2.695m-1.952 4.048C16.3 18.59 14.279 19.987 12 21c-4.5-2-8-5.5-8-11V6q1.334 0 2.667-.333");
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="xckdw2bce"/></g>`,
		"fallback": "coolicons:shield-off-duocolor-sharp",
	});
}

export default Component;
