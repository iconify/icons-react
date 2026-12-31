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
		"content": `<style>.wz_i34-7p {
  fill: currentColor;
  d: path("M8 22a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.487.426.887.942 1.176 1.521c.291.578.466 1.207.516 1.851a1 1 0 0 1-1.408.991l-.304-.137a3.01 3.01 0 0 0-3.301.503a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979a6.95 6.95 0 0 0 .916 3.525A1 1 0 0 1 12.048 22Zm10.707-7.707c.336.335.792.707 1.293.707a1.997 1.997 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0c-.965-.414-1.874-.999-2.539-1.821C14.344 19.204 14 18.145 14 17c0-.531.21-1.039.586-1.414A2 2 0 0 1 16 15c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0");
}
</style><path class="wz_i34-7p"/>`,
		"fallback": "coolicons:house-shield-corner-fill-round",
	});
}

export default Component;
