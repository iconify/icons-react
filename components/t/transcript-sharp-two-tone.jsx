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

.kfudfxb9b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L7 23C6.4477 23 6 22.5523 6 22L6 11L14 11L14 1Z");
  stroke: none;
}

.ldrky6utb {
  d: path("M14 2L21 2L21 22L7 22L7 11M3 2.5L3 7.5M7 1L7 9M11 2.5L11 7.5M10 14L16 14M10 18L18 18");
}
</style><g class="gp_8x1bzb"><path class="kfudfxb9b"/><path class="ldrky6utb"/></g>`,
		"fallback": "keyline-icons:transcript-sharp-two-tone",
	});
}

export default Component;
