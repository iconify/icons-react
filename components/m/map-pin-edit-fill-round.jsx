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
		"content": `<style>.b1_po7bmu {
  fill: currentColor;
  d: path("M8.963 19.876c-1.802-1.661-3.349-3.669-4.226-5.974A10.9 10.9 0 0 1 4 10a7.98 7.98 0 0 1 2.343-5.657A7.98 7.98 0 0 1 12 2a7.98 7.98 0 0 1 5.657 2.343A7.98 7.98 0 0 1 20 10c-.001 3.878-2.192 7.322-4.963 9.876a20 20 0 0 1-2.482 1.956a1 1 0 0 1-1.11 0a20 20 0 0 1-2.482-1.956M8 11v2a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 10.414a2 2 0 0 0 0-2.828L14.414 7a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 11");
}
</style><path class="b1_po7bmu"/>`,
		"fallback": "coolicons:map-pin-edit-fill-round",
	});
}

export default Component;
