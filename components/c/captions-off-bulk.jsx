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

.efeagdbxx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.923 17.68L8.243 4H19a3 3 0 0 1 3 3v10q0 .345-.077.68M4.128 4.128l15.744 15.744A3 3 0 0 1 19 20H5a3 3 0 0 1-3-3V7c0-1.32.866-2.487 2.128-2.872");
}

.nytcvxbzt {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L9.586 11H7a1 1 0 0 1 0-2h.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M7 13h2a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="efeagdbxx"/><path class="nytcvxbzt"/></g>`,
		"fallback": "coolicons:captions-off-bulk",
	});
}

export default Component;
