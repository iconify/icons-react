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
		"content": `<style>.ctmrjuo_w {
  fill: currentColor;
  d: path("M4 3h16a1 1 0 0 1 1 1v6.337a1 1 0 0 1-1.332.943a5 5 0 0 0-6.278 2.77a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178l.925 2.313a1 1 0 0 1-.222 1.078l-.204.204A1 1 0 0 1 13 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m11 13a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="ctmrjuo_w"/>`,
		"fallback": "coolicons:note-help-corner-fill-sharp",
	});
}

export default Component;
