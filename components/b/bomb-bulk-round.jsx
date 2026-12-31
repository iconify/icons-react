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
		"content": `<style>.anrqylb6v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.192 11.223a7.71 7.71 0 1 1-4.415-4.415l1.516-1.515a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.x0obufovv {
  d: path("M15.793 6.793L18 4.586V4a2 2 0 0 1 2-2h1a1 1 0 0 1 0 2h-1v.586A2 2 0 0 1 19.414 6l-2.207 2.207a.999.999 0 1 1-1.414-1.414m-9.478 5.65c.2-.476.491-.908.857-1.271A3.98 3.98 0 0 1 10 10a1 1 0 0 1 0 2c-.533 0-1.039.207-1.414.586A1.98 1.98 0 0 0 8 14a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557");
}
</style><g class="cuyn6tgcc"><path class="anrqylb6v"/><path class="x0obufovv"/></g>`,
		"fallback": "coolicons:bomb-bulk-round",
	});
}

export default Component;
