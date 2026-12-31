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
		"content": `<style>.bfrfs7bst {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7v14m0-10h14a4 4 0 0 1 4 4v6M3 18h18M7 11v7m7-15v4m-2-2h4");
}

.ft5dv1b6b {
  fill: none;
}

.o-i3qgstb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 11a4 4 0 0 1 4 4v3H3v-7Z");
}
</style><g class="ft5dv1b6b"><path class="o-i3qgstb"/><path class="bfrfs7bst"/></g>`,
		"fallback": "coolicons:hospital-bed-duotone-round",
	});
}

export default Component;
