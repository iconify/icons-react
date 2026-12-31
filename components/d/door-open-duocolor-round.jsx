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
		"content": `<style>.ha6nthg2d {
  d: path("M14 21H6V8.123a4 4 0 0 1 3.03-3.88l4-1A.78.78 0 0 1 14 4zM3 21h11m4 0h3M14 5a4 4 0 0 1 4 4v12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z_ao2-ups {
  stroke-opacity: 0.4;
  d: path("M10 12h.01");
}
</style><g class="nrj6p8qat"><path class="z_ao2-ups"/><path class="ha6nthg2d"/></g>`,
		"fallback": "coolicons:door-open-duocolor-round",
	});
}

export default Component;
