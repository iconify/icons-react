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

.ljh1qebvm {
  d: path("M3.707 4.293L9.414 10h5.172l5.707-5.707a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414M21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.ozg-pit1t {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 5v8a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1");
}
</style><g class="cuyn6tgcc"><path class="ozg-pit1t"/><path class="ljh1qebvm"/></g>`,
		"fallback": "coolicons:mail-minus-corner-bulk-sharp",
	});
}

export default Component;
