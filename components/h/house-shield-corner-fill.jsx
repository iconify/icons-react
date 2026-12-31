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
		"content": `<style>.ffplbxr2m {
  fill: currentColor;
  d: path("M6 22a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908v.601a.998.998 0 0 1-1.412.911l-.316-.143a3.01 3.01 0 0 0-3.3.504a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979a6.95 6.95 0 0 0 .916 3.525A1 1 0 0 1 12.048 22Zm12.707-7.707c.336.335.792.707 1.293.707a1.997 1.997 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0c-.965-.414-1.874-.999-2.539-1.821C14.344 19.204 14 18.145 14 17c0-.531.21-1.039.586-1.414A2 2 0 0 1 16 15c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0");
}
</style><path class="ffplbxr2m"/>`,
		"fallback": "coolicons:house-shield-corner-fill",
	});
}

export default Component;
