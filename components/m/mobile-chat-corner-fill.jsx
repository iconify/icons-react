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
		"content": `<style>.se36vgbvk {
  fill: currentColor;
  d: path("m13.626 12.779l-.052.04a3.5 3.5 0 0 0-.485.43A4 4 0 0 0 12 16v5a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v7c0 .303-.137.59-.374.779m2.081 8.928A1 1 0 0 1 14 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2.586Z");
}
</style><path class="se36vgbvk"/>`,
		"fallback": "coolicons:mobile-chat-corner-fill",
	});
}

export default Component;
