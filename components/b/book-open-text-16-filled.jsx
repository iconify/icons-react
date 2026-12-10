import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.yv-sn61fw {
  fill: currentColor;
  d: path("M6 2c.788 0 1.499.331 2 .862A2.74 2.74 0 0 1 10 2h3.25c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 13.25 14H10a2.74 2.74 0 0 1-2-.862A2.74 2.74 0 0 1 6 14H2.75A1.75 1.75 0 0 1 1 12.25v-8.5C1 2.784 1.784 2 2.75 2zM2.75 3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25H6c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25zm7.25 0c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h3.25a.25.25 0 0 0 .25-.25v-8.5a.25.25 0 0 0-.25-.25zM5.25 9a.75.75 0 0 1 0 1.5h-1a.75.75 0 0 1 0-1.5zm6.5 0a.75.75 0 0 1 0 1.5h-1a.75.75 0 0 1 0-1.5zm-6.5-3.5a.75.75 0 0 1 0 1.5h-1a.75.75 0 0 1 0-1.5zm6.5 0a.75.75 0 0 1 0 1.5h-1a.75.75 0 0 1 0-1.5z");
}
</style><path class="yv-sn61fw"/>`,
		"fallback": "fluent:book-open-text-16-filled",
	});
}

export default Component;
