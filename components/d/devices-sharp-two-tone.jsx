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
		"content": `<style>.aurky1gau {
  fill: currentColor;
  d: path("M16.5 6.5C16.5 7.3285 15.8285 8 15 8C14.1716 8 13.5 7.3285 13.5 6.5C13.5 5.6716 14.1716 5 15 5C15.8285 5 16.5 5.6716 16.5 6.5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.l00f-ea5s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 10L12 10C12.5523 10 13 10.4477 13 11L13 18C13 18.5523 12.5523 19 12 19L2 19C1.4477 19 1 18.5523 1 18L1 11C1 10.4477 1.4477 10 2 10ZM16 10L22 10C22.5523 10 23 10.4477 23 11L23 22C23 22.5523 22.5523 23 22 23L16 23C15.4477 23 15 22.5523 15 22L15 11C15 10.4477 15.4477 10 16 10Z");
  stroke: none;
}

.y-2v6j0qt {
  d: path("M8 8L8 7L8 2L22 2L22 7L22 8M2 11L12 11L12 18L2 18L2 11ZM7 18L7 22M4 22L5 22L9 22L10 22M16 11L22 11L22 22L16 22L16 11Z");
}
</style><g class="gp_8x1bzb"><path class="l00f-ea5s"/><path class="y-2v6j0qt"/><path class="aurky1gau"/></g>`,
		"fallback": "keyline-icons:devices-sharp-two-tone",
	});
}

export default Component;
