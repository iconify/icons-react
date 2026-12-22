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
		"content": `<style>.axivx3p3e {
  fill: currentColor;
  d: path("M20.888 12H17a3 3 0 0 0-2.656 4.407a1 1 0 0 1-.176 1.175l-1.293 1.293A2.98 2.98 0 0 0 12 20.912a1 1 0 0 1-1.112.97a9.9 9.9 0 0 1-3.019-.836l-4.673.935a1 1 0 0 1-1.177-1.177l.935-4.673A9.946 9.946 0 0 1 17.517 3.726a9.9 9.9 0 0 1 2.123 1.909a10 10 0 0 1 1.494 2.434a10 10 0 0 1 .748 2.819A1 1 0 0 1 20.888 12M22 19a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="axivx3p3e"/>`,
		"fallback": "coolicons:chat-circle-share-corner-fill-round",
	});
}

export default Component;
