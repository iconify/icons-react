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

.t31jigbdj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.4472 8.6056L12.4472 11.1056C12.786 11.275 13 11.6212 13 12C13 12.3788 12.786 12.725 12.4472 12.8944L2.4472 17.8944C2.3084 17.9639 2.1552 18 2 18C1.4477 18 1 17.5523 1 17L1 7C1 6.4477 1.4477 6 2 6C2.1552 6 2.3084 6.0361 2.4472 6.1056Z");
  stroke: none;
}

.tlo54vbno {
  d: path("M2 7L12 12L2 17ZM12 12L23 12");
}
</style><g class="gp_8x1bzb"><path class="t31jigbdj"/><path class="tlo54vbno"/></g>`,
		"fallback": "keyline-icons:line-triangle-left-horizontal-sharp-two-tone",
	});
}

export default Component;
