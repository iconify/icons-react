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
		"content": `<style>.hyrs-10br {
  fill: currentColor;
  d: path("M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5.797a1.002 1.002 0 0 1-1.5.866a5.003 5.003 0 0 0-7.11 2.387a4.8 4.8 0 0 0-.39 1.884c0 .286.018.537.09.816a1 1 0 0 1-.968 1.25H8c-.478 0-.973.388-1.294.708l-1.999 1.999a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19m13-3a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="hyrs-10br"/>`,
		"fallback": "coolicons:chat-help-corner-fill",
	});
}

export default Component;
