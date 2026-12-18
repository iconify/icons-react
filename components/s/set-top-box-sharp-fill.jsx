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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jz-xzabxl {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 5L22 5C22.5523 5 23 5.4477 23 6L23 16C23 16.5523 22.5523 17 22 17L2 17C1.4477 17 1 16.5523 1 16L1 6C1 5.4477 1.4477 5 2 5ZM5 10L5 12L12 12L12 10ZM17 10C16.4477 10 16 10.4477 16 11C16 11.5523 16.4477 12 17 12C17.5523 12 18 11.5523 18 11C18 10.4477 17.5523 10 17 10Z");
  stroke: none;
}

.u4qgq4drb {
  d: path("M6 16V19M18 16V19");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="jz-xzabxl"/><path class="u4qgq4drb"/></g>`,
		"fallback": "keyline-icons:set-top-box-sharp-fill",
	});
}

export default Component;
