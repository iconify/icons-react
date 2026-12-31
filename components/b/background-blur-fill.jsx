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
		"content": `<style>.mgi1elp1t {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m5.01 3H10a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m4 0H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M8.5 10a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 8.5 10m4 0a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 12.5 10M6 11h.01a1 1 0 0 0 0-2H6a1 1 0 0 0 0 2m12.01-2H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M8.5 14a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 8.5 14m4 0a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 12.5 14m-6.49-1H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m12 0H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-8 4H10a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m4 0H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="mgi1elp1t"/>`,
		"fallback": "coolicons:background-blur-fill",
	});
}

export default Component;
