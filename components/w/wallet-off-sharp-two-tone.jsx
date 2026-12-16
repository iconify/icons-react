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

.h20p4wbhv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M21.7071 21.7071C21.5262 21.8881 21.2762 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 4.1716 2.3358 3.4216 2.8787 2.8787L21.7071 21.7071ZM5.6569 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 18.3431L5.6569 2Z");
  stroke: none;
}

.v23x3xxhm {
  d: path("M21 21L3 21L3 5C3 4.4477 3.2239 3.9477 3.5858 3.5858M3 5C3 6.1046 3.8954 7 5 7L7 7M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="h20p4wbhv"/><path class="v23x3xxhm"/></g>`,
		"fallback": "keyline-icons:wallet-off-sharp-two-tone",
	});
}

export default Component;
