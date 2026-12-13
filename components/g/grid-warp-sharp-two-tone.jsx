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
		"content": `<style>.cywehx_hy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L12 2Z");
  stroke: none;
}

.di_bp1j3w {
  d: path("M3 3L21 3L21 21L3 21L3 3ZM9 3C6.6667 8.5 6.6667 15.5 9 21M15 3C17.3333 8.5 17.3333 15.5 15 21M3 9C8.5 6.6667 15.5 6.6667 21 9M3 15C8.5 17.3333 15.5 17.3333 21 15");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="cywehx_hy"/><path class="di_bp1j3w"/></g>`,
		"fallback": "keyline-icons:grid-warp-sharp-two-tone",
	});
}

export default Component;
