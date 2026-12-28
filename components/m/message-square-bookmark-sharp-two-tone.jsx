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

.ipewkti2v {
  d: path("M21 14.7475L21 17L7 17L3 21L3 3L11 3M14 3L21 3L21 11.75L17.5 10.1848L14 11.75Z");
}

.xil7bkd4x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 15.7475L22 17C22 17.5523 21.5523 18 21 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L10 2C10.5523 2 11 2.4477 11 3L11 14.7475L21 14.7475C21.5523 14.7475 22 15.1952 22 15.7475Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="xil7bkd4x"/><path class="ipewkti2v"/></g>`,
		"fallback": "keyline-icons:message-square-bookmark-sharp-two-tone",
	});
}

export default Component;
