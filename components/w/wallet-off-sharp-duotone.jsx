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

.dvce5hbul {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M21.7071 21.7071C21.5262 21.8881 21.2762 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 4.1716 2.3358 3.4216 2.8787 2.8787L21.7071 21.7071ZM4.2929 4.2929C4.1119 4.4739 4 4.7239 4 5C4 5.5523 4.4477 6 5 6L6 6L4.2929 4.2929ZM5.6569 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 18.3431L5.6569 2ZM9.6569 6L17 6L17 4L7.6569 4L9.6569 6Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="dvce5hbul"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:wallet-off-sharp-duotone",
	});
}

export default Component;
