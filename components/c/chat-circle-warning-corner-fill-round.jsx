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
		"content": `<style>.af45qjbhl {
  fill: currentColor;
  d: path("M15 14.99v5.729a1 1 0 0 1-.777.975a9.9 9.9 0 0 1-3.406.18a9.9 9.9 0 0 1-2.948-.828l-4.673.935a1 1 0 0 1-1.177-1.177l.935-4.673a9.945 9.945 0 1 1 18.986-3.82a1.001 1.001 0 0 1-1.734.648A3.004 3.004 0 0 0 15 14.99m4 .01v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="af45qjbhl"/>`,
		"fallback": "coolicons:chat-circle-warning-corner-fill-round",
	});
}

export default Component;
