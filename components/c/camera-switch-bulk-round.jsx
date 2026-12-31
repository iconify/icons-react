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

.ljeccnb5s {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 11v5a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5v-5a5 5 0 0 1 4.568-4.982l1.725-1.725C9.008 3.578 9.961 3 11 3h2c1.039 0 1.992.578 2.707 1.293l1.725 1.725A5 5 0 0 1 22 11");
}

.t_qgp9bvu {
  d: path("M14.01 8.856A1 1 0 0 1 16 9v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 8 17v-2a1 1 0 0 1 .991-1H11a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><g class="cuyn6tgcc"><path class="ljeccnb5s"/><path class="t_qgp9bvu"/></g>`,
		"fallback": "coolicons:camera-switch-bulk-round",
	});
}

export default Component;
