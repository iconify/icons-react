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

.j21bw5e7j {
  d: path("M15 4L23 4");
}

.o71q046oh {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 11.0001L20 11C20.5523 11 21 11.4477 21 12L21 21C21 21.5523 20.5523 22 20 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2L10 2L10 4.0001L8 4.0001ZM8 13L8 20L14 20L14 13ZM3 6.5L3 8.5L6 8.5L6 6.5ZM3 11L3 13L6 13L6 11ZM3 15.5L3 17.5L6 17.5L6 15.5ZM16 15.5L16 17.5L19 17.5L19 15.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="o71q046oh"/><path class="j21bw5e7j"/></g>`,
		"fallback": "keyline-icons:film-minus-sharp-fill",
	});
}

export default Component;
