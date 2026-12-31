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
		"content": `<style>.jgzle03wi {
  fill: currentColor;
  d: path("M12.414 5H19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293ZM14 10c-.501 0-.957-.372-1.293-.707a1 1 0 0 0-1.414 0c-.336.335-.792.707-1.293.707a1.997 1.997 0 0 0-2 2c.001 2.581 1.454 3.845 3.553 4.894a1 1 0 0 0 .894 0c.955-.477 1.908-1.05 2.584-1.894c.686-.858.969-1.913.969-3c0-.531-.21-1.039-.586-1.414A2 2 0 0 0 14 10");
}
</style><path class="jgzle03wi"/>`,
		"fallback": "coolicons:folder-shield-fill",
	});
}

export default Component;
