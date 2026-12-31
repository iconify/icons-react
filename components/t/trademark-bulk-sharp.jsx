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

.ees1wrbdd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 8a1.002 1.002 0 0 1 1.707-.707L17 10.586l3.293-3.293A1 1 0 0 1 22 8v8a1 1 0 0 1-2 0v-5.586l-2.293 2.293a1 1 0 0 1-1.414 0L14 10.414V16a1 1 0 0 1-2 0Z");
}

.qd1xr5ifa {
  d: path("M6 7h3a1 1 0 0 1 0 2H7v7a1 1 0 0 1-2 0V9H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="ees1wrbdd"/><path class="qd1xr5ifa"/></g>`,
		"fallback": "coolicons:trademark-bulk-sharp",
	});
}

export default Component;
