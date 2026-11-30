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
		"content": `<style>.csc4otbsj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 18C13 20.0711 11.0711 22 9 22C6.9289 22 5 20.0711 5 18C5 15.9289 6.9289 14 9 14C11.0711 14 13 15.9289 13 18Z");
  stroke: none;
}

.eg908nbtp {
  d: path("M12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15C10.6569 15 12 16.3431 12 18ZM12 18L12 4C12 3.4477 12.4477 3 13 3C13.2652 3 13.5196 3.1054 13.7071 3.2929L18 7.5858L18 12");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="csc4otbsj"/><path class="eg908nbtp"/></g>`,
		"fallback": "keyline-icons:eighth-note-sharp-two-tone",
	});
}

export default Component;
