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

.rsvzw6bws {
  fill: currentColor;
  d: path("M6 10C3.9289 10 2 8.0711 2 6C2 3.9289 3.9289 2 6 2C8.0711 2 10 3.9289 10 6C10 8.0711 8.0711 10 6 10ZM18 22C15.9289 22 14 20.0711 14 18C14 15.9289 15.9289 14 18 14C20.0711 14 22 15.9289 22 18C22 20.0711 20.0711 22 18 22Z");
  stroke: none;
}

.y3-u04bsm {
  d: path("M6 22L6 9C6.1667 12 8.2 18 15 18L16 18M14.7071 2.7071L21.2929 9.2929M21.2929 2.7071L14.7071 9.2929");
}
</style><g class="gp_8x1bzb"><path class="y3-u04bsm"/><path class="rsvzw6bws"/></g>`,
		"fallback": "keyline-icons:git-branch-x-sharp-fill",
	});
}

export default Component;
