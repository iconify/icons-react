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
		"content": `<style>.b1pdxde8u {
  d: path("M13 11v3h4a3 3 0 0 1 3 3v1.267a2.001 2.001 0 1 1-2 0V17a1 1 0 0 0-1-1h-4v2.267a2.001 2.001 0 1 1-2 0V16H7a.997.997 0 0 0-1 1v1.267a2.001 2.001 0 1 1-2 0V17a3 3 0 0 1 3-3h4v-3a1 1 0 0 1 2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.fiv7o8s6f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.667 12a3.668 3.668 0 0 1-.7-7.267A4.7 4.7 0 0 1 9.88 2.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 16 12Z");
}
</style><g class="cuyn6tgcc"><path class="fiv7o8s6f"/><path class="b1pdxde8u"/></g>`,
		"fallback": "coolicons:cloud-network-bulk",
	});
}

export default Component;
