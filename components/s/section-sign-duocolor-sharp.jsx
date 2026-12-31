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
		"content": `<style>.d9gqupbph {
  stroke-opacity: 0.4;
  d: path("M8 12c0-1.657 1.79-3 4-3m4 3c0 1.657-1.79 3-4 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tj94hvb-f {
  d: path("M16 6c0-1.657-1.79-3-4-3S8 4.343 8 6c0 4 8 2 8 6m-8 6c0 1.657 1.79 3 4 3s4-1.343 4-3c0-4-8-2-8-6");
}
</style><g class="nrj6p8qat"><path class="d9gqupbph"/><path class="tj94hvb-f"/></g>`,
		"fallback": "coolicons:section-sign-duocolor-sharp",
	});
}

export default Component;
