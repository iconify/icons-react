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
		"content": `<style>.a_s5zsb8m {
  fill: currentColor;
  d: path("m4.482 5.068l-.776-.776A3 3 0 0 1 5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707Zm-2.19.638l5.001 5.001C8.009 11.423 8.959 11.999 10 12h3.527a5.96 5.96 0 0 1 3.856-1.969l4.325-4.325A3 3 0 0 1 22 7v3.797a1 1 0 0 1-1.499.866A4.95 4.95 0 0 0 18.237 11a4.94 4.94 0 0 0-2.316.447a4.95 4.95 0 0 0-1.855 1.457a4.94 4.94 0 0 0-.981 2.144c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18v1a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294M22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Z");
}
</style><path class="a_s5zsb8m"/>`,
		"fallback": "coolicons:mail-lock-corner-fill",
	});
}

export default Component;
