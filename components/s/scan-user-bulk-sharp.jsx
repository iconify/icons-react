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

.di8pwgb4f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 9a4 4 0 1 1 8 0a4 4 0 0 1-8 0m9 9H7a1 1 0 0 1-.69-1.724a8.25 8.25 0 0 1 11.38 0A1 1 0 0 1 17 18");
}

.mq0e3isef {
  d: path("M2 3a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2H4v3a1 1 0 0 1-2 0Zm19-1a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V4h-3a1 1 0 0 1 0-2ZM8.936 14.59A8.2 8.2 0 0 1 12 14a8.2 8.2 0 0 1 3.064.59a8.2 8.2 0 0 1 2.626 1.686a1 1 0 1 1-1.38 1.448a6.2 6.2 0 0 0-1.989-1.277A6.2 6.2 0 0 0 12 16a6.2 6.2 0 0 0-2.321.447a6.2 6.2 0 0 0-1.989 1.277a1 1 0 1 1-1.38-1.448a8.2 8.2 0 0 1 2.626-1.686M3 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 2 0v3h3a1 1 0 0 1 0 2Zm19-1a1 1 0 0 1-1 1h-4a1 1 0 0 1 0-2h3v-3a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="di8pwgb4f"/><path class="mq0e3isef"/></g>`,
		"fallback": "coolicons:scan-user-bulk-sharp",
	});
}

export default Component;
