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
		"content": `<style>.li20xdbts {
  fill: currentColor;
  d: path("m4.482 5.068l-.776-.776A3 3 0 0 1 5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707Zm-2.19.638l5.001 5.001c.712.72 1.668 1.292 2.707 1.293h4c1.039-.001 1.995-.573 2.707-1.293l5.001-5.001A3 3 0 0 1 22 7v5.347a1 1 0 0 1-1.75.661a3.006 3.006 0 0 0-3.874-.531A3 3 0 0 0 15 14.99V19a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="li20xdbts"/>`,
		"fallback": "coolicons:mail-warning-corner-fill",
	});
}

export default Component;
