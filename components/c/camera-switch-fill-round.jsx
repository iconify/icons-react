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
		"content": `<style>.e-3t34bwt {
  fill: currentColor;
  d: path("m6.568 6.018l1.725-1.725C9.008 3.578 9.961 3 11 3h2c1.039 0 1.992.578 2.707 1.293l1.725 1.725A5 5 0 0 1 22 11v5a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5v-5a5 5 0 0 1 4.568-4.982m5.631 4.384A1.002 1.002 0 0 0 13 12h2a.997.997 0 0 0 1-1V9a1 1 0 0 0-1.99-.144a4.606 4.606 0 0 0-5.842 1.589a1 1 0 0 0 1.664 1.11a2.59 2.59 0 0 1 2.367-1.153m-.398 5.196A1.002 1.002 0 0 0 11 14H8.991A1 1 0 0 0 8 15v2a1 1 0 0 0 1.99.144a4.606 4.606 0 0 0 5.842-1.589a1 1 0 0 0-1.664-1.11a2.59 2.59 0 0 1-2.367 1.153");
}
</style><path class="e-3t34bwt"/>`,
		"fallback": "coolicons:camera-switch-fill-round",
	});
}

export default Component;
