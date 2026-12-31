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

.uzjn7t9so {
  d: path("M4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m10.293 9.707L12 15.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}

.xbfr8jbdo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3Z");
}
</style><g class="cuyn6tgcc"><path class="xbfr8jbdo"/><path class="uzjn7t9so"/></g>`,
		"fallback": "coolicons:panel-top-close-bulk",
	});
}

export default Component;
