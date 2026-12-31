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

.sx5cbrbvl {
  d: path("M10.882 3.882Q11.44 3.478 12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 .958-.106 1.855-.305 2.695m-1.952 4.048C16.3 18.59 14.279 19.987 12 21c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q.9 0 1.801-.199");
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="sx5cbrbvl"/></g>`,
		"fallback": "coolicons:shield-off-duocolor-round",
	});
}

export default Component;
