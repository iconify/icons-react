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
		"content": `<style>.sxgwypcnq {
  fill: currentColor;
  d: path("M10 4c.788 0 1.499.331 2 .862A2.74 2.74 0 0 1 14 4h6.25c.966 0 1.75.784 1.75 1.75v12.5A1.75 1.75 0 0 1 20.25 20H14a2.74 2.74 0 0 1-2-.862A2.74 2.74 0 0 1 10 20H3.75A1.75 1.75 0 0 1 2 18.25V5.75C2 4.784 2.784 4 3.75 4zM3.75 5.5a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25H10c.69 0 1.25-.56 1.25-1.25V6.75c0-.69-.56-1.25-1.25-1.25zM14 5.5c-.69 0-1.25.56-1.25 1.25v10.5c0 .69.56 1.25 1.25 1.25h6.25a.25.25 0 0 0 .25-.25V5.75a.25.25 0 0 0-.25-.25zM8.75 13a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5zm9.5 0a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5zm-9.5-4a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5zm9.5 0a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5z");
}
</style><path class="sxgwypcnq"/>`,
		"fallback": "fluent:book-open-text-24-regular",
	});
}

export default Component;
