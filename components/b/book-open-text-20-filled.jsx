import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ryj36obyw {
  fill: currentColor;
  d: path("M8 3c.788 0 1.499.331 2 .862A2.74 2.74 0 0 1 12 3h4.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 16.25 17H12a2.74 2.74 0 0 1-2-.862A2.74 2.74 0 0 1 8 17H3.75A1.75 1.75 0 0 1 2 15.25V4.75C2 3.784 2.784 3 3.75 3zM3.75 4.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25H8c.69 0 1.25-.56 1.25-1.25v-8.5c0-.69-.56-1.25-1.25-1.25zm8.25 0c-.69 0-1.25.56-1.25 1.25v8.5c0 .69.56 1.25 1.25 1.25h4.25a.25.25 0 0 0 .25-.25V4.75a.25.25 0 0 0-.25-.25zM7 11a.75.75 0 0 1 0 1.5H5.75a.75.75 0 0 1 0-1.5zm7.25 0a.75.75 0 0 1 0 1.5H13a.75.75 0 0 1 0-1.5zM7 7a.75.75 0 0 1 0 1.5H5.75a.75.75 0 0 1 0-1.5zm7.25 0a.75.75 0 0 1 0 1.5H13A.75.75 0 0 1 13 7z");
}
</style><path class="ryj36obyw"/>`,
		"fallback": "fluent:book-open-text-20-filled",
	});
}

export default Component;
