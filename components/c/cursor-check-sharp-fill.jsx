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
		"content": `<style>.basuswbht {
  fill: currentColor;
  d: path("M6.9137 21.3097L1.0509 3.3097C0.7955 2.5258 1.5451 1.7871 2.3252 2.0538L20.3252 8.2081C21.1705 8.4971 21.2415 9.665 20.4375 10.0543L12.954 13.6783L8.7444 21.4751C8.3268 22.2487 7.1859 22.1456 6.9137 21.3097Z");
  stroke: none;
}

.c_kmjtbgu {
  d: path("M15.7071 17.7071L18 20L22.2929 15.7071");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="basuswbht"/><path class="c_kmjtbgu"/></g>`,
		"fallback": "keyline-icons:cursor-check-sharp-fill",
	});
}

export default Component;
