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

.dc12_ccbs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7 8H8a1 1 0 0 1-1-1c0-1.078.822-1.857 1.724-2.309C9.725 9.191 10.889 9 12 9c1.478 0 3.445.39 4.449 1.576c.34.401.551.894.551 1.424a1 1 0 0 1-1 1");
}

.n_b-wsbid {
  d: path("M13 12v3h3a4.006 4.006 0 0 1 3.926 3.227a2 2 0 1 1-2.038.11A2.01 2.01 0 0 0 16 17h-3v1.267a2.001 2.001 0 1 1-2 0V17H8c-.848 0-1.606.538-1.888 1.337a2 2 0 1 1-2.038-.11A4.005 4.005 0 0 1 8 15h3v-3a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="dc12_ccbs"/><path class="n_b-wsbid"/></g>`,
		"fallback": "coolicons:network-user-bulk-round",
	});
}

export default Component;
