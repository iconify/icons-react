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
		"content": `<style>.apbl1sb_p {
  fill: currentColor;
  d: path("M22 13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3a1 1 0 0 1-1 1H8c-.478 0-.973.388-1.294.708l-1.999 1.999a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3Zm-7 3h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="apbl1sb_p"/>`,
		"fallback": "coolicons:chat-minus-corner-fill",
	});
}

export default Component;
