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
		"content": `<style>.x-vn8ob7w {
  fill: currentColor;
  d: path("M5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707L3.706 4.292A3 3 0 0 1 5 4M2.292 5.706l5.001 5.001c.712.72 1.668 1.292 2.707 1.293h4c1.039-.001 1.995-.573 2.707-1.293l5.001-5.001A3 3 0 0 1 22 7v6a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="x-vn8ob7w"/>`,
		"fallback": "coolicons:mail-minus-corner-fill",
	});
}

export default Component;
