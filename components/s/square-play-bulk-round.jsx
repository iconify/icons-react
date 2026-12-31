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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.w7uwd1ncb {
  d: path("m12.555 8.168l3 2a2.202 2.202 0 0 1 0 3.664l-3 2c-1.054.702-2.501.442-3.2-.628A2.2 2.2 0 0 1 9 14v-4c0-.428.121-.845.355-1.204c.699-1.07 2.146-1.33 3.2-.628M11 14c0 .087.05.155.127.193c.106.053.22.04.318-.025l3-2a.203.203 0 0 0 0-.336l-3-2a.31.31 0 0 0-.318-.025A.21.21 0 0 0 11 10Z");
}

.yqxcxg4xa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="yqxcxg4xa"/><path class="w7uwd1ncb"/></g>`,
		"fallback": "coolicons:square-play-bulk-round",
	});
}

export default Component;
