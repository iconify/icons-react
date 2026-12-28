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

.lge5g8pmw {
  d: path("M4 11C2.741 10.0557 2 8.5738 2 7C2 4.2386 4.2386 2 7 2C9.7614 2 12 4.2386 12 7C12 8.5738 11.259 10.0557 10 11M10 3C10.8655 2.3509 11.9181 2 13 2C15.7614 2 18 4.2386 18 7C18 8.5738 17.259 10.0557 16 11M4 11L16 11L16 17L4 17ZM16 12.6L22 10.4L22 17.6L16 15.4M10 17L5.3014 22.3394M10 17L14.6986 22.3394");
}

.t17anmgpl {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="lge5g8pmw"/><path clip-rule="evenodd" class="t17anmgpl"/></g>`,
		"fallback": "keyline-icons:camera-movie-sharp",
	});
}

export default Component;
