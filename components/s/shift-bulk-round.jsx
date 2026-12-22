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

.eo57t5b5g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 20h-2a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1H6c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.311.311.456.752.382 1.186C19.928 13.428 18.898 14 18 14h-1a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3");
}

.p18_vgbkd {
  d: path("M11 20a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1H6c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.311.311.456.752.382 1.186C19.928 13.428 18.898 14 18 14h-1a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3Zm2-2a1 1 0 0 0 1-1v-2a3 3 0 0 1 3-3h.586l-5.293-5.293a.414.414 0 0 0-.586 0L6.414 12H7a3 3 0 0 1 3 3v2a1 1 0 0 0 1 1Z");
}
</style><g class="cuyn6tgcc"><path class="eo57t5b5g"/><path class="p18_vgbkd"/></g>`,
		"fallback": "coolicons:shift-bulk-round",
	});
}

export default Component;
