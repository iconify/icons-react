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
		"content": `<style>.g-uz0rbat {
  stroke-opacity: 0.4;
  d: path("M1.4286 12.9464L2 12.6754C3.7509 11.8449 5.7677 11.7774 7.5702 12.4889C9.3727 13.2004 10.7996 14.6273 11.5111 16.4298C12.2226 18.2323 12.1551 20.2491 11.3246 22L11.0536 22.5714");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vt3ifxbkk {
  d: path("M5 12L5 2M1.7071 5.2929L5 2L8.2929 5.2929M12 19L22 19M18.7071 15.7071L22 19L18.7071 22.2929M9.9497 14.0503L18 6M12.7574 6L18 6L18 11.2426");
}
</style><g class="gp_8x1bzb"><path class="g-uz0rbat"/><path class="vt3ifxbkk"/></g>`,
		"fallback": "keyline-icons:normals-sharp-two-tone",
	});
}

export default Component;
