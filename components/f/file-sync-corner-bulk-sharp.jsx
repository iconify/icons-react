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
		"content": `<style>.awgq2zbed {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm4.199 7.402a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598m-2.209 6.742A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}

.cq8scjsyt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v.326a2 2 0 0 1-1.757 1.985l-.914.112a6.64 6.64 0 0 0-3.024 1.096l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008l-.036.053A3 3 0 0 0 12 16v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="cq8scjsyt"/><path class="awgq2zbed"/></g>`,
		"fallback": "coolicons:file-sync-corner-bulk-sharp",
	});
}

export default Component;
