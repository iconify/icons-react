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
		"content": `<style>.av3dkcchw {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.784-2.784A3.99 3.99 0 0 1 15 22H9a4 4 0 0 1 0-8h3.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M10 2h4a4.98 4.98 0 0 1 3.536 1.464A5 5 0 0 1 19 7a1 1 0 0 1-2 0a3 3 0 0 0-3-3h-4q-.342 0-.675.076a1 1 0 0 1-.931-.267v-.001a1 1 0 0 1 .484-1.682A5 5 0 0 1 10 2M9 16a2 2 0 1 0 0 4h6c.958 0 1.782-.681 1.965-1.621L14.586 16Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.n9139ybri {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.947 16.705L10.243 6H17a5 5 0 0 1 5 5v3a3.98 3.98 0 0 1-1.053 2.705M6.083 6.083L18 18H6a4 4 0 0 1-4-4v-3a5.01 5.01 0 0 1 4.083-4.917");
}
</style><g class="cuyn6tgcc"><path class="n9139ybri"/><path class="av3dkcchw"/></g>`,
		"fallback": "coolicons:printer-off-bulk-round",
	});
}

export default Component;
