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

.pmutupb8j {
  d: path("M3 2.5L3 7.5M7 1L7 9M11 2.5L11 7.5");
}

.x_f84m-8s {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L7 23C6.4477 23 6 22.5523 6 22L6 11L14 11L14 1ZM10 13L10 15L16 15L16 13L10 13ZM10 17L10 19L18 19L18 17L10 17Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="x_f84m-8s"/><path class="pmutupb8j"/></g>`,
		"fallback": "keyline-icons:transcript-sharp-fill",
	});
}

export default Component;
