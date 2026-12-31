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

.vymnc9bed {
  d: path("M19 14L19 20M16 17L19 20L22 17");
}

.xqx4v0bfv {
  fill: currentColor;
  d: path("M2 3L22 3C22.5523 3 23 3.4477 23 4L23 10C23 10.5523 22.5523 11 22 11L13 11L13 20C13 20.5523 12.5523 21 12 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3ZM3 8L3 10L21 10L21 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="xqx4v0bfv"/><path class="vymnc9bed"/></g>`,
		"fallback": "keyline-icons:credit-card-arrow-down-sharp-fill",
	});
}

export default Component;
