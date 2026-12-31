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

.nytcvxbzt {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L9.586 11H7a1 1 0 0 1 0-2h.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M7 13h2a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}

.rmno26bgf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.475 17.233L8.243 4H17a5 5 0 0 1 5 5v6a5 5 0 0 1-.525 2.233M4.608 4.608l14.784 14.784c-.734.4-1.556.608-2.392.608H7a5 5 0 0 1-5-5V9c0-1.832.998-3.517 2.608-4.392");
}
</style><g class="cuyn6tgcc"><path class="rmno26bgf"/><path class="nytcvxbzt"/></g>`,
		"fallback": "coolicons:captions-off-bulk-round",
	});
}

export default Component;
