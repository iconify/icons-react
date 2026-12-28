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
		"content": `<style>.akjcq3bkq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 14L8 21C8 21.5523 7.5523 22 7 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 7L22 7C22.5523 7 23 7.4477 23 8L23 13C23 13.5523 22.5523 14 22 14Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.smgy5_bfq {
  d: path("M3 3L7 3L7 21L3 21ZM1 21L9 21M7 8L22 8L22 13L7 13M10.65 13L13.15 8M15.65 13L18.15 8");
}
</style><g class="gp_8x1bzb"><path class="akjcq3bkq"/><path class="smgy5_bfq"/></g>`,
		"fallback": "keyline-icons:barrier-gate-sharp-two-tone",
	});
}

export default Component;
