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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.kbt2s0-7x {
  d: path("M3 16L21 16L21 19L3 19Z");
}

.pnxnm1n2f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.5193 14L7 9.6492L7 4C7 3.4477 7.4477 3 8 3L16 3C16.5523 3 17 3.4477 17 4L17 9.6492L20.4807 14L22 14C22.5523 14 23 14.4477 23 15L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 15C1 14.4477 1.4477 14 2 14Z");
}
</style><g class="cuyn6tgcc"><path class="pnxnm1n2f"/><path class="kbt2s0-7x"/></g>`,
		"fallback": "keyline-icons:cooker-hood-sharp-duotone",
	});
}

export default Component;
