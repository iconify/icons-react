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

.k4kc3ibnw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2.122a1 1 0 0 1-1.25.968a2.96 2.96 0 0 0-1.476-.006a2.96 2.96 0 0 0-1.302.698a1 1 0 0 1-.533.251a4.01 4.01 0 0 0-3.155 2.474A3.9 3.9 0 0 0 12 16.979a6.94 6.94 0 0 0 .916 3.525A1 1 0 0 1 12.048 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}

.t_nsylbcx {
  d: path("M19.707 8.293A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1.698-.716l.009.008v.001ZM14 7a1 1 0 0 0 1 1h1.586L14 5.414Zm6 8c.531 0 1.039.21 1.414.586c.376.375.587.883.586 1.414c0 1.145-.344 2.204-1.067 3.098c-.665.822-1.574 1.407-2.539 1.821a1 1 0 0 1-.788 0c-.965-.414-1.874-.999-2.539-1.821C14.344 19.204 14 18.145 14 17c0-.531.21-1.039.586-1.414A2 2 0 0 1 16 15c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0c.336.335.792.707 1.293.707");
}
</style><g class="cuyn6tgcc"><path class="k4kc3ibnw"/><path class="t_nsylbcx"/></g>`,
		"fallback": "coolicons:file-shield-corner-bulk-round",
	});
}

export default Component;
