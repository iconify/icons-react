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
		"content": `<style>.klku4lmel {
  fill: currentColor;
  d: path("M12.122 18H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7.797a1.002 1.002 0 0 1-1.5.866a5.003 5.003 0 0 0-7.11 2.387a4.8 4.8 0 0 0-.39 1.884c0 .286.018.537.09.816a1 1 0 0 1-.968 1.25M15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="klku4lmel"/>`,
		"fallback": "coolicons:chat-help-corner-fill-sharp",
	});
}

export default Component;
