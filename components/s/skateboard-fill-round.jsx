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
		"content": `<style>.hqi0nkb_z {
  fill: currentColor;
  d: path("m3.555 8.168l1.992 1.328A2.94 2.94 0 0 0 7.211 10h9.578a2.94 2.94 0 0 0 1.664-.504l1.992-1.328a1 1 0 0 1 1.11 1.664l-1.993 1.328c-.455.304-.96.531-1.488.672a3 3 0 1 1-4.31.168h-3.528a3 3 0 1 1-4.31-.168a5 5 0 0 1-1.488-.672L2.445 9.832a1 1 0 0 1 1.11-1.664M7 14a1 1 0 1 0 2 0a1 1 0 0 0-2 0m8 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="hqi0nkb_z"/>`,
		"fallback": "coolicons:skateboard-fill-round",
	});
}

export default Component;
