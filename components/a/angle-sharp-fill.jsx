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
		"content": `<style>.ehie_xb1d {
  d: path("M22 21L3 21L11.6523 2.4222");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v24r8-c_c {
  fill: currentColor;
  d: path("M3 21L7.1053 12.1852C10.3544 13.9258 12.3832 17.314 12.3832 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v24r8-c_c"/><path class="ehie_xb1d"/></g>`,
		"fallback": "keyline-icons:angle-sharp-fill",
	});
}

export default Component;
