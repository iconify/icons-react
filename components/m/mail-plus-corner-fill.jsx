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
		"content": `<style>.glzc8fd5e {
  fill: currentColor;
  d: path("m4.482 5.068l-.776-.776A3 3 0 0 1 5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707Zm-2.19.638l5.001 5.001c.712.72 1.668 1.292 2.707 1.293h4c1.039-.001 1.995-.573 2.707-1.293l5.001-5.001A3 3 0 0 1 22 7v5.347a1 1 0 0 1-1.747.665a2.996 2.996 0 0 0-4.4-.114a2.95 2.95 0 0 0-.781 1.425a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-2.233 3.678a1 1 0 0 1-.968 1.25H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="glzc8fd5e"/>`,
		"fallback": "coolicons:mail-plus-corner-fill",
	});
}

export default Component;
