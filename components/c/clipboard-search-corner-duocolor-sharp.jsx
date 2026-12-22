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

.r8gc1-b7x {
  d: path("M9 5H5v16h6.471M19 11.173V5h-4M9 5V3h6v2M9 5v2h6V5");
}
</style><g class="nrj6p8qat"><path class="ozn_t7bmd"/><path class="r8gc1-b7x"/></g>`,
		"fallback": "coolicons:clipboard-search-corner-duocolor-sharp",
	});
}

export default Component;
