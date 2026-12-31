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

.uu6u8zgph {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.9 5a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm11.2 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2ZM9.7 8a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2Zm8.4 0a1 1 0 0 1 0 2h-3.8a1 1 0 0 1 0-2Z");
}

.v6y52ccoz {
  d: path("M18.1 11a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2ZM6.9 14a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm5.6 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm5.6 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-8.4 3a1 1 0 0 1 0 2H3.1a1 1 0 0 1 0-2Zm11.2 0a1 1 0 0 1 0 2h-6.6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="uu6u8zgph"/><path class="v6y52ccoz"/></g>`,
		"fallback": "coolicons:mistral-bulk-sharp",
	});
}

export default Component;
