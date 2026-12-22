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

.da30d5bzr {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm1.236 6.832A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.o6utf3bdl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9c0 .531-.21 1.039-.586 1.414A2 2 0 0 1 18 11a4.98 4.98 0 0 0-5 4.942c-.012.4.059.799.208 1.17l1.406 3.517A.998.998 0 0 1 13.686 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="o6utf3bdl"/><path class="da30d5bzr"/></g>`,
		"fallback": "coolicons:file-help-corner-bulk-sharp",
	});
}

export default Component;
