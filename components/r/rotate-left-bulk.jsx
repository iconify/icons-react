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

.do-2n65xm {
  d: path("M14.414 5H17a3.004 3.004 0 0 1 3 3v2a1 1 0 0 1-2 0V8a1 1 0 0 0-1-1h-2.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414Z");
}

.iqq7-853j {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 14v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h1a1 1 0 0 1 1 1a2.98 2.98 0 0 0 .879 2.12l3 3.001a2.99 2.99 0 0 0 2.997.748a1 1 0 0 1 1.001.25c.278.28.609.501.974.652c.364.152.755.23 1.149.229a1 1 0 0 1 1 1");
}
</style><g class="cuyn6tgcc"><path class="iqq7-853j"/><path class="do-2n65xm"/></g>`,
		"fallback": "coolicons:rotate-left-bulk",
	});
}

export default Component;
