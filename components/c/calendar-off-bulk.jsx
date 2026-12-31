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

.d3x4-f6_n {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L8.586 10H4a1 1 0 0 1 0-2h2.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M17 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m-2.757 7l-2-2H20a1 1 0 0 1 0 2Z");
}

.uaq84bhml {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 16.757L8.243 4H18a3 3 0 0 1 3 3ZM4.438 4.438l16.124 16.124A3 3 0 0 1 18 22H6a3 3 0 0 1-3-3V7c0-1.047.544-2.018 1.438-2.562");
}
</style><g class="cuyn6tgcc"><path class="uaq84bhml"/><path class="d3x4-f6_n"/></g>`,
		"fallback": "coolicons:calendar-off-bulk",
	});
}

export default Component;
