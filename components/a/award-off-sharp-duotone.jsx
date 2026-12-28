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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.h9r3kmt2x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.9554 15.9554C14.7888 16.6202 13.4388 17 12 17C10.674 17 9.4234 16.6774 8.3223 16.1064L6.7483 20.226L11.6295 18.2789C11.7474 18.2319 11.8731 18.2077 12 18.2077C12.1269 18.2077 12.2526 18.2319 12.3705 18.2789L17.2517 20.226L16.2109 17.5019L17.145 17.145L18.8774 18.8774L19.9341 21.6431C19.9777 21.757 20 21.878 20 22C20 22.5523 19.5523 23 19 23C18.8731 23 18.7474 22.9758 18.6295 22.9288L12 20.2843L5.3705 22.9288C5.2526 22.9758 5.1269 23 5 23C4.4477 23 4 22.5523 4 22C4 21.878 4.0223 21.757 4.0659 21.6431L6.6306 14.9305C5.0149 13.4668 4 11.3519 4 9C4 7.5612 4.3798 6.2112 5.0446 5.0446ZM6.9985 2.7559C8.3683 1.6572 10.1074 1 12 1C16.4183 1 20 4.5817 20 9C20 10.8926 19.3428 12.6317 18.2441 14.0015Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="h9r3kmt2x"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:award-off-sharp-duotone",
	});
}

export default Component;
