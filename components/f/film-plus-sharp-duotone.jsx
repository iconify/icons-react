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
		"content": `<style>.dpxn2h5ef {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M14 12L20 12C20.5523 12 21 12.4477 21 13L21 22C21 22.5523 20.5523 23 20 23L2 23C1.4477 23 1 22.5523 1 22L1 4C1 3.4477 1.4477 3 2 3L10 3L10 5.0001L8 5.0001L8 12.0001Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ntq22w6oh {
  d: path("M19 1L19 9M15 5L23 5");
}

.x5h_dzbcf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 14L14 14L14 21L8 21ZM3 7.5L6 7.5L6 9.5L3 9.5ZM3 12L6 12L6 14L3 14ZM3 16.5L6 16.5L6 18.5L3 18.5ZM16 16.5L19 16.5L19 18.5L16 18.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="dpxn2h5ef"/><path clip-rule="evenodd" class="x5h_dzbcf"/><path class="ntq22w6oh"/></g>`,
		"fallback": "keyline-icons:film-plus-sharp-duotone",
	});
}

export default Component;
