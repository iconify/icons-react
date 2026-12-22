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
		"content": `<style>.aqw75kbxd {
  fill: currentColor;
  d: path("M7 8V7a5 5 0 0 1 10 0v2q0 .177-.06.342l-.766 2.103a1.2 1.2 0 0 1-.299.43l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm8-1a3 3 0 1 0-6 0v1h6Zm-2 14v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="aqw75kbxd"/>`,
		"fallback": "coolicons:lock-edit-corner-fill-sharp",
	});
}

export default Component;
