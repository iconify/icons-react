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
		"content": `<style>.dq714lftb {
  d: path("m3 12l2-6c.5-1.5 1.5-2 3-2h8c1.5 0 2.5.5 3 2l2 6v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sqvzj8bhm {
  stroke-opacity: 0.4;
  d: path("M3 12h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3");
}
</style><g class="nrj6p8qat"><path class="sqvzj8bhm"/><path class="dq714lftb"/></g>`,
		"fallback": "coolicons:inbox-duocolor-round",
	});
}

export default Component;
