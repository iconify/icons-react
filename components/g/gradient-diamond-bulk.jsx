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

.hz9rwjbzd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m2.707 10.707l3.586 3.586a1 1 0 0 0 1.414 0l3.586-3.586a1 1 0 0 0 0-1.414l-3.586-3.586a1 1 0 0 0-1.414 0l-3.586 3.586a1 1 0 0 0 0 1.414");
}

.mcdpb0c8f {
  d: path("M14.707 8.293L17 10.586a2 2 0 0 1 0 2.828L13.414 17a2 2 0 0 1-2.828 0L7 13.414a2 2 0 0 1 0-2.828L10.586 7a2 2 0 0 1 2.828 0Zm-1.414 1.414L12 8.414L8.414 12L12 15.586L15.586 12Z");
}
</style><g class="cuyn6tgcc"><path class="hz9rwjbzd"/><path class="mcdpb0c8f"/></g>`,
		"fallback": "coolicons:gradient-diamond-bulk",
	});
}

export default Component;
