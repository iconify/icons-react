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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ozn_t7bmd {
  stroke-opacity: 0.4;
  d: path("M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.tvmkrxb2d {
  d: path("M9.747 20.828C6.78 18.776 3 14.86 3 10a7 7 0 1 1 14 0q0 .538-.06 1.061M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}
</style><g class="nrj6p8qat"><path class="ozn_t7bmd"/><path class="tvmkrxb2d"/></g>`,
		"fallback": "coolicons:map-pin-search-corner-duocolor-round",
	});
}

export default Component;
