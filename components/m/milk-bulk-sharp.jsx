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

.i5q_pubbp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a1 1 0 0 1 1 1v2.667L20.8 9.4a1 1 0 0 1 .2.6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10a1 1 0 0 1 .2-.6L6 5.667V3a1 1 0 0 1 1-1");
}

.jmvql1bma {
  d: path("M10.5 9H20a1 1 0 0 1 0 2h-9v10a1 1 0 0 1-2 0V10.333L6.2 6.6a1 1 0 0 1 1.6-1.2Zm6.1 4.2c.416.312.802.685 1.147 1.073C18.416 15.026 19 15.96 19 17a2.999 2.999 0 0 1-5.121 2.121A3 3 0 0 1 13 17c.001-1.377 1.033-2.623 2.029-3.495q.18-.16.371-.305a1 1 0 0 1 1.2 0m-.6 2.134c-.387.388-1 1.1-1 1.666a1 1 0 0 0 .293.707A1 1 0 0 0 16 18a1 1 0 0 0 .707-.293A1 1 0 0 0 17 17c0-.566-.613-1.278-1-1.666");
}
</style><g class="cuyn6tgcc"><path class="i5q_pubbp"/><path class="jmvql1bma"/></g>`,
		"fallback": "coolicons:milk-bulk-sharp",
	});
}

export default Component;
