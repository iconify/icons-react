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

.j39h9jjyc {
  fill: currentColor;
  d: path("M14.4914 16.2C14.3885 17.7636 13.0877 19 11.498 19C9.8411 19 8.498 17.6569 8.498 16C8.498 14.3431 9.8411 13 11.498 13C11.8494 13 12.1867 13.0604 12.5 13.1714L12.5 9C12.5 8.4477 12.9477 8 13.5 8C13.6552 8 13.8084 8.0361 13.9472 8.1056L17.9472 10.1056C18.286 10.275 18.5 10.6212 18.5 11L18.5 14L16.5 14L16.5 11.618L14.5 10.618L14.5 16.2L14.4914 16.2Z");
  stroke: none;
}

.u_95jybqu {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9");
}

.x2lf-hb7h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="x2lf-hb7h"/><path class="j39h9jjyc"/><path class="u_95jybqu"/></g>`,
		"fallback": "keyline-icons:text-to-music-sharp-duotone",
	});
}

export default Component;
