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
		"content": `<style>.kznr7jhjp {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2.122a1 1 0 0 1-1.25.968a2.96 2.96 0 0 0-1.476-.006a2.96 2.96 0 0 0-1.302.698a1 1 0 0 1-.533.251a4.01 4.01 0 0 0-3.155 2.474A3.9 3.9 0 0 0 12 16.979a6.94 6.94 0 0 0 .916 3.525A1 1 0 0 1 12.048 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Zm5.707 8.293c.336.335.792.707 1.293.707a1.997 1.997 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0c-.965-.414-1.874-.999-2.539-1.821C14.344 19.204 14 18.145 14 17c0-.531.21-1.039.586-1.414A2 2 0 0 1 16 15c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0");
}
</style><path class="kznr7jhjp"/>`,
		"fallback": "coolicons:file-shield-corner-fill-round",
	});
}

export default Component;
