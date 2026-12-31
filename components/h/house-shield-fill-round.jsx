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
		"content": `<style>.n3qwivuxi {
  fill: currentColor;
  d: path("M3 17v-5.185a5 5 0 0 1 1.707-3.763l4-3.5a5 5 0 0 1 6.586 0l4 3.5A5 5 0 0 1 21 11.815V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5m11-5c-.501 0-.957-.372-1.293-.707a1 1 0 0 0-1.414 0c-.336.335-.792.707-1.293.707a1.997 1.997 0 0 0-2 2c.001 2.581 1.454 3.845 3.553 4.894a1 1 0 0 0 .894 0c.955-.477 1.908-1.05 2.584-1.894c.686-.858.969-1.913.969-3c0-.531-.21-1.039-.586-1.414A2 2 0 0 0 14 12");
}
</style><path class="n3qwivuxi"/>`,
		"fallback": "coolicons:house-shield-fill-round",
	});
}

export default Component;
