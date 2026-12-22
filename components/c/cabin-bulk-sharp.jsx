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
		"content": `<style>.ai237mb3y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.659 9.247c.217.19.341.465.341.753v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xl4dlzbjo {
  d: path("M16 3a1 1 0 0 1 2 0v4.375a1 1 0 0 1-2 0ZM5 9h15a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm4 7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5a1 1 0 0 1-2 0v-4h-2v4a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="ai237mb3y"/><path class="xl4dlzbjo"/></g>`,
		"fallback": "coolicons:cabin-bulk-sharp",
	});
}

export default Component;
