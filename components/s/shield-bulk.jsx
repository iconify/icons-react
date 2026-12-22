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

.gnbfvdmtx {
  d: path("M18 2a3 3 0 0 1 3 3v5c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V5a3 3 0 0 1 3-3ZM6 4a.997.997 0 0 0-1 1v5c.001 4.767 2.874 7.952 7 9.9c4.126-1.948 6.999-5.133 7-9.9V5a1 1 0 0 0-1-1Z");
}

.sf2-14icu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 2h12a3 3 0 0 1 3 3v5c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V5a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="sf2-14icu"/><path class="gnbfvdmtx"/></g>`,
		"fallback": "coolicons:shield-bulk",
	});
}

export default Component;
