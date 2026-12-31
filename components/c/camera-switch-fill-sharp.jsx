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
		"content": `<style>.znuydtbjk {
  fill: currentColor;
  d: path("M3 6h3.586l2.707-2.707A1 1 0 0 1 10 3h4c.265 0 .52.105.707.293L17.414 6H21a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1m9.199 4.402A1.002 1.002 0 0 0 13 12h2a.997.997 0 0 0 1-1V9a1 1 0 0 0-1.99-.144a4.606 4.606 0 0 0-5.842 1.589a1 1 0 0 0 1.664 1.11a2.59 2.59 0 0 1 2.367-1.153m-.398 5.196A1.002 1.002 0 0 0 11 14H8.991A1 1 0 0 0 8 15v2a1 1 0 0 0 1.99.144a4.606 4.606 0 0 0 5.842-1.589a1 1 0 0 0-1.664-1.11a2.59 2.59 0 0 1-2.367 1.153");
}
</style><path class="znuydtbjk"/>`,
		"fallback": "coolicons:camera-switch-fill-sharp",
	});
}

export default Component;
