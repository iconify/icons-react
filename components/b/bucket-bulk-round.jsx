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

.ecv6d-sly {
  d: path("M3 11a1 1 0 0 1 0-2h1.061a8 8 0 0 1 7.938-7a8 8 0 0 1 7.94 6.997V9H21a1 1 0 0 1 0 2Zm14.918-2A6.001 6.001 0 0 0 7.759 5.755l-.002.002A5.97 5.97 0 0 0 6.082 9Z");
}

.y6bothb1m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 9a1.002 1.002 0 0 1 .984 1.179l-1.552 8.537A4 4 0 0 1 14.496 22H9.504a4 4 0 0 1-3.936-3.284l-1.552-8.537A1 1 0 0 1 5 9Z");
}
</style><g class="cuyn6tgcc"><path class="y6bothb1m"/><path class="ecv6d-sly"/></g>`,
		"fallback": "coolicons:bucket-bulk-round",
	});
}

export default Component;
