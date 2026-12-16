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

.ig5mu0dxr {
  fill: currentColor;
  d: path("M18 7C18.5523 7 19 7.4477 19 8C19 8.5523 18.5523 9 18 9C17.4477 9 17 8.5523 17 8C17 7.4477 17.4477 7 18 7Z");
  stroke: none;
}

.n2gkjabwe {
  d: path("M4 16L4 4L11 4M2 16L22 16L22 20L2 20L2 16ZM18 4C20.2091 4 22 5.7909 22 8C22 10.2091 20.2091 12 18 12C15.7909 12 14 10.2091 14 8C14 5.7909 15.7909 4 18 4Z");
}

.x7uafhbvl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 15L22 15C22.5523 15 23 15.4477 23 16L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 16C1 15.4477 1.4477 15 2 15ZM18 3C20.7614 3 23 5.2386 23 8C23 10.7614 20.7614 13 18 13C15.2386 13 13 10.7614 13 8C13 5.2386 15.2386 3 18 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="x7uafhbvl"/><path class="n2gkjabwe"/><path class="ig5mu0dxr"/></g>`,
		"fallback": "keyline-icons:laptop-record-sharp-two-tone",
	});
}

export default Component;
