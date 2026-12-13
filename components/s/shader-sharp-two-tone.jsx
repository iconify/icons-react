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

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.kq9lb6byy {
  d: path("M3 3L21 3L21 21L3 21L3 3ZM3 9C6 6.4 9 6.4 12 9C15 11.6 18 11.6 21 9M3 15C6 12.4 9 12.4 12 15C15 17.6 18 17.6 21 15");
}
</style><g class="gp_8x1bzb"><path class="cywehx_hy"/><path class="kq9lb6byy"/></g>`,
		"fallback": "keyline-icons:shader-sharp-two-tone",
	});
}

export default Component;
