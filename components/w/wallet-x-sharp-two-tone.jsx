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
		"content": `<style>.aqoh-abmd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 21L12 12L3 12C2.4477 12 2 11.5523 2 11L2 5C2 3.3431 3.3431 2 5 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 21C22 21.5523 21.5523 22 21 22L13 22C12.4477 22 12 21.5523 12 21Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w3ldvobkd {
  d: path("M3 12L3 5C3 3.8954 3.8954 3 5 3L18 3L18 7L21 7L21 21L12 21M3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L16 12L16 16L21 16M2.7071 14.7071L9.2929 21.2929M9.2929 14.7071L2.7071 21.2929");
}
</style><g class="gp_8x1bzb"><path class="aqoh-abmd"/><path class="w3ldvobkd"/></g>`,
		"fallback": "keyline-icons:wallet-x-sharp-two-tone",
	});
}

export default Component;
