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

.h1rd4c81r {
  d: path("M20 20L2 20L2 4L4 4M2 7L10.7786 10.7786M1.7071 1.7071L22.2929 22.2929");
}

.lfdq-3brc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M21 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3L3 3L21 21ZM6.6569 3L22 3C22.5523 3 23 3.4477 23 4L23 19.3431L6.6569 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="lfdq-3brc"/><path class="h1rd4c81r"/></g>`,
		"fallback": "keyline-icons:mail-off-sharp-two-tone",
	});
}

export default Component;
