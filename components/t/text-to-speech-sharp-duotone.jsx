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
		"content": `<style>.b7fbm7war {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9M9.5 13.5L9.5 16.5M13.5 8.5L13.5 18.5M17.5 10.5L17.5 16.5");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x2lf-hb7h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="x2lf-hb7h"/><path class="b7fbm7war"/></g>`,
		"fallback": "keyline-icons:text-to-speech-sharp-duotone",
	});
}

export default Component;
