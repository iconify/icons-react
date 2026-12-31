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

.kr97luqyo {
  d: path("M13.221 8.995a3.244 3.244 0 1 0 1.072 5.298a.999.999 0 1 1 1.414 1.414a5.2 5.2 0 0 1-1.735 1.152a5.2 5.2 0 0 1-1.972.384a5.242 5.242 0 0 1-1.972-10.102A5.2 5.2 0 0 1 12 6.757a5.2 5.2 0 0 1 1.972.384c.65.263 1.241.655 1.735 1.152a.999.999 0 1 1-1.414 1.414a3.2 3.2 0 0 0-1.072-.712");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="kr97luqyo"/></g>`,
		"fallback": "coolicons:copyright-bulk-sharp",
	});
}

export default Component;
