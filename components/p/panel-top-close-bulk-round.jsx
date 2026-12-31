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

.qu5lrmbhn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 16a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5Z");
}

.uzjn7t9so {
  d: path("M4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m10.293 9.707L12 15.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><g class="cuyn6tgcc"><path class="qu5lrmbhn"/><path class="uzjn7t9so"/></g>`,
		"fallback": "coolicons:panel-top-close-bulk-round",
	});
}

export default Component;
