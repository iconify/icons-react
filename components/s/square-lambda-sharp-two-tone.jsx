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

.iw2zn_j2v {
  d: path("M3 3L21 3L21 21L3 21L3 3ZM8.1111 9.3889L8.1111 8.3889C8.1111 7.6218 8.7329 7 9.5 7C10.1304 7 10.6818 7.4247 10.8428 8.0342L12.6789 14.9861C13.0868 16.5303 15.2233 16.6719 15.8314 15.1951L15.8889 15.0556L16.144 14.4367M11.7435 11.4444L8.1111 17L7.8151 17.4528");
}

.v8hgvi38z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v8hgvi38z"/><path class="iw2zn_j2v"/></g>`,
		"fallback": "keyline-icons:square-lambda-sharp-two-tone",
	});
}

export default Component;
