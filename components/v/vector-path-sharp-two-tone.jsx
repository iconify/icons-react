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
		"content": `<style>.a8a60cbxp {
  d: path("M17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM17 4.5L4.5 4.5L4.5 17");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z2cusac3g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 1L22 1C22.5523 1 23 1.4477 23 2L23 7C23 7.5523 22.5523 8 22 8L17 8C16.4477 8 16 7.5523 16 7L16 2C16 1.4477 16.4477 1 17 1ZM2 16L7 16C7.5523 16 8 16.4477 8 17L8 22C8 22.5523 7.5523 23 7 23L2 23C1.4477 23 1 22.5523 1 22L1 17C1 16.4477 1.4477 16 2 16Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="z2cusac3g"/><path class="a8a60cbxp"/></g>`,
		"fallback": "keyline-icons:vector-path-sharp-two-tone",
	});
}

export default Component;
