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
		"content": `<style>.cxksqibuo {
  fill: currentColor;
  d: path("M4 13L4 3C4 2.4477 4.4477 2 5 2L19 2C19.5523 2 20 2.4477 20 3L20 8L20 13L18 13L18 8L6 8L6 13L4 13Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.h3x9iwctw {
  d: path("M2 13L22 13M6 13L18.252 21.168M18 13L5.748 21.168");
}
</style><g class="gp_8x1bzb"><path class="cxksqibuo"/><path class="h3x9iwctw"/></g>`,
		"fallback": "keyline-icons:director-chair-sharp-fill",
	});
}

export default Component;
