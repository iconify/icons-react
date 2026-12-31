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
		"content": `<style>.s04sinhml {
  fill: currentColor;
  d: path("M5 6h1.586l1.707-1.707C9.008 3.578 9.961 3 11 3h2c1.039 0 1.992.578 2.707 1.293L17.414 6H19a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3m7.199 4.402A1.002 1.002 0 0 0 13 12h2a.997.997 0 0 0 1-1V9a1 1 0 0 0-1.99-.144a4.606 4.606 0 0 0-5.842 1.589a1 1 0 0 0 1.664 1.11a2.59 2.59 0 0 1 2.367-1.153m-.398 5.196A1.002 1.002 0 0 0 11 14H8.991A1 1 0 0 0 8 15v2a1 1 0 0 0 1.99.144a4.606 4.606 0 0 0 5.842-1.589a1 1 0 0 0-1.664-1.11a2.59 2.59 0 0 1-2.367 1.153");
}
</style><path class="s04sinhml"/>`,
		"fallback": "coolicons:camera-switch-fill",
	});
}

export default Component;
