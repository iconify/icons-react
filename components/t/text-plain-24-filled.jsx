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
		"content": `<style>.efqukts1g {
  fill: currentColor;
  d: path("M4 13h6v-3h2v5h1v5h-2v-5H3v5H1v-5h1v-5h2zm18 7h-2v-1h-1v1h-3v-2h3v-1h1v-2h-4v-2h4v-3h2zm-6-2h-2v-3h2zm0-6h-2v-2h2zM6 10H4V6h2zm4 0H8V6h2zm10 0h-4V8h4zM8 6H6V3h2z");
}
</style><path class="efqukts1g"/>`,
		"fallback": "fluent:text-plain-24-filled",
	});
}

export default Component;
