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

.hp30_1bpr {
  d: path("M2 13L22 13L22 22L2 22L2 13ZM2 13L5 6L13 6M19 1L19 5");
}

.n-re_0cra {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1.0809 12.6061L4.0809 5.6061C4.2384 5.2384 4.6 5 5 5L13 5L13 12L22 12C22.5523 12 23 12.4477 23 13L23 22C23 22.5523 22.5523 23 22 23L2 23C1.4477 23 1 22.5523 1 22L1 13C1 12.8646 1.0275 12.7306 1.0809 12.6061Z");
  stroke: none;
}

.oc1rfzlrk {
  fill: currentColor;
  d: path("M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5ZM20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="n-re_0cra"/><path class="hp30_1bpr"/><path class="oc1rfzlrk"/></g>`,
		"fallback": "keyline-icons:hard-drive-alert-sharp-two-tone",
	});
}

export default Component;
