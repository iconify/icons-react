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
		"content": `<style>.s179jibpl {
  fill: currentColor;
  d: path("M4.378 5H3a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V6.183a8 8 0 0 0-.958 1.341a7.9 7.9 0 0 0-1.044 3.531a1 1 0 1 1-1.996-.11a9.9 9.9 0 0 1 1.304-4.413Q3.771 5.716 4.378 5m10.329 9.707l-3.2 3.2a2.13 2.13 0 0 1-3.014 0l-2.4-2.4a2.13 2.13 0 0 1 0-3.014l6.4-6.4a2.13 2.13 0 0 1 3.014 0l2.4 2.4a2.13 2.13 0 0 1 0 3.014ZM19.622 19H21a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-.991V16a1 1 0 0 1 2 0v1.817a8 8 0 0 0 .958-1.341a7.9 7.9 0 0 0 1.044-3.531a1 1 0 1 1 1.996.11a9.9 9.9 0 0 1-1.304 4.413A10 10 0 0 1 19.622 19");
}
</style><path class="s179jibpl"/>`,
		"fallback": "coolicons:rotate-device-fill",
	});
}

export default Component;
