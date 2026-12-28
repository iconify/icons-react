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

.vjvskxjgt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.518 3.1238C11.6657 3.0426 11.8315 3 12 3C12.1685 3 12.3343 3.0426 12.482 3.1238L22.482 8.6252C22.8015 8.801 23 9.1367 23 9.5014L23 14.4986C23 14.8633 22.8015 15.199 22.482 15.3748L12.482 20.8762C12.3343 20.9574 12.1685 21 12 21C11.8315 21 11.6657 20.9574 11.518 20.8762L1.518 15.3748C1.1985 15.199 1 14.8633 1 14.4986L1 9.5014C1 9.1367 1.1985 8.801 1.518 8.6252Z");
  stroke: none;
}

.yrrjhhbes {
  d: path("M12 4L22 9.5014L22 14.4986L12 20L2 14.4986L2 9.5014ZM2 9.5014L12 15.1514L22 9.5014M12 15.1514L12 20M17 6.7507L7 12.3264M7 6.7507L17 12.3264");
}
</style><g class="gp_8x1bzb"><path class="vjvskxjgt"/><path class="yrrjhhbes"/></g>`,
		"fallback": "keyline-icons:layer-grid-sharp-two-tone",
	});
}

export default Component;
