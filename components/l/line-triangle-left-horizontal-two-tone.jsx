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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s-p6pl3dw {
  d: path("M3.4471 7.1068L11.4471 11.1055C12.1843 11.474 12.1843 12.526 11.4471 12.8945L3.4471 16.8932C2.7822 17.2255 2 16.742 2 15.9987L2 8.0013C2 7.258 2.7822 6.7745 3.4471 7.1068ZM12 12L22 12");
}

.tmpvodbri {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.8942 8.2117L11.8942 10.211C12.6301 10.5789 13 11.299 13 12C13 12.701 12.6301 13.4211 11.8942 13.789L3.8942 17.7877C3.2301 18.1196 2.5007 18.0413 1.9484 17.6999C1.3961 17.3585 1 16.7411 1 15.9987L1 8.0013C1 7.2589 1.3961 6.6415 1.9484 6.3001C2.5007 5.9587 3.2301 5.8804 3.8942 6.2123Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tmpvodbri"/><path class="s-p6pl3dw"/></g>`,
		"fallback": "keyline-icons:line-triangle-left-horizontal-two-tone",
	});
}

export default Component;
