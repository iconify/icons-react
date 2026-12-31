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
		"content": `<style>.jfn16e50u {
  fill: currentColor;
  d: path("M18 22H6a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3m-4-10c-.501 0-.957-.372-1.293-.707a1 1 0 0 0-1.414 0c-.336.335-.792.707-1.293.707a1.997 1.997 0 0 0-2 2c.001 2.581 1.454 3.845 3.553 4.894a1 1 0 0 0 .894 0c.955-.477 1.908-1.05 2.584-1.894c.686-.858.969-1.913.969-3c0-.531-.21-1.039-.586-1.414A2 2 0 0 0 14 12");
}
</style><path class="jfn16e50u"/>`,
		"fallback": "coolicons:house-shield-fill",
	});
}

export default Component;
