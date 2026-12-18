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

.y-2v6j0qt {
  d: path("M8 8L8 7L8 2L22 2L22 7L22 8M2 11L12 11L12 18L2 18L2 11ZM7 18L7 22M4 22L5 22L9 22L10 22M16 11L22 11L22 22L16 22L16 11Z");
}
</style><g class="gp_8x1bzb"><path class="y-2v6j0qt"/><path class="aurky1gau"/></g>`,
		"fallback": "keyline-icons:devices-sharp",
	});
}

export default Component;
