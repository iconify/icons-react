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

.oq4i4b6cp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 22v-9a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v9H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7c.217.19.341.465.341.753v11a1 1 0 0 1-1 1Z");
}

.r27ljacvd {
  d: path("M9 14v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7c.217.19.341.465.341.753v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-7Zm7-2a1 1 0 0 1 1 1v7h2v-9.546l-7-6.125l-7 6.125V20h2v-7a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="oq4i4b6cp"/><path class="r27ljacvd"/></g>`,
		"fallback": "coolicons:house-garage-open-bulk-sharp",
	});
}

export default Component;
