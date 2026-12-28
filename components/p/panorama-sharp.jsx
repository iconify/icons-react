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
		"content": `<style>.eiyer-cgq {
  fill: currentColor;
  d: path("M9 10C9 10.8284 8.3284 11.5 7.5 11.5C6.6716 11.5 6 10.8284 6 10C6 9.1716 6.6716 8.5 7.5 8.5C8.3284 8.5 9 9.1716 9 10Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.lykxhubny {
  d: path("M2 4C9 6.486 15 6.486 22 4L22 20C15 17.514 9 17.514 2 20ZM8.0041 18.446L14.5 11.7L22 17");
}
</style><g class="gp_8x1bzb"><path class="lykxhubny"/><path class="eiyer-cgq"/></g>`,
		"fallback": "keyline-icons:panorama-sharp",
	});
}

export default Component;
