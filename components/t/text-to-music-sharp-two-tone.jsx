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
		"content": `<style>.giuv3s0me {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9M11 5L22 5L22 22L5 22L5 12M11.5 14C12.6046 14 13.5 14.8954 13.5 16C13.5 17.1046 12.6046 18 11.5 18C10.3954 18 9.5 17.1046 9.5 16C9.5 14.8954 10.3954 14 11.5 14ZM13.5 16L13.5 9L17.5 11L17.5 14");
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
</style><g class="gp_8x1bzb"><path class="x2lf-hb7h"/><path class="giuv3s0me"/></g>`,
		"fallback": "keyline-icons:text-to-music-sharp-two-tone",
	});
}

export default Component;
