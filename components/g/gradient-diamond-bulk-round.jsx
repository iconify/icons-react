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

.mcdpb0c8f {
  d: path("M14.707 8.293L17 10.586a2 2 0 0 1 0 2.828L13.414 17a2 2 0 0 1-2.828 0L7 13.414a2 2 0 0 1 0-2.828L10.586 7a2 2 0 0 1 2.828 0Zm-1.414 1.414L12 8.414L8.414 12L12 15.586L15.586 12Z");
}

.qdr6weeop {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m.707 10.707l3.586 3.586a1 1 0 0 0 1.414 0l3.586-3.586a1 1 0 0 0 0-1.414l-3.586-3.586a1 1 0 0 0-1.414 0l-3.586 3.586a1 1 0 0 0 0 1.414");
}
</style><g class="cuyn6tgcc"><path class="qdr6weeop"/><path class="mcdpb0c8f"/></g>`,
		"fallback": "coolicons:gradient-diamond-bulk-round",
	});
}

export default Component;
