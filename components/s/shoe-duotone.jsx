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
		"content": `<style>.cill_bc8t {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 14V7c2 2 4 2 6-1l6 5c3.5.5 6 1.5 6 4M11 8l-2 2m5 1l-2 2m9 2v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2");
}

.cmbmw0b_c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 16V7c2.336 2.334 4.298 1.55 6-1l6 5c3.5.5 6 1.5 6 4v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="cmbmw0b_c"/><path class="cill_bc8t"/></g>`,
		"fallback": "coolicons:shoe-duotone",
	});
}

export default Component;
