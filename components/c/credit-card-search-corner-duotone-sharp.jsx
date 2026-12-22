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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.j7j_-cbro {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11.471h-.977A6.833 6.833 0 0 0 11.238 19H3V5h18Z");
}

.kze8slh8i {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.173 19H3V5h18v6.471M3 9h18M7 15h4m9 5a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="j7j_-cbro"/><path class="kze8slh8i"/></g>`,
		"fallback": "coolicons:credit-card-search-corner-duotone-sharp",
	});
}

export default Component;
