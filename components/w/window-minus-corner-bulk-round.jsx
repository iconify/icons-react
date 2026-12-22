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

.f5-gcfb5z {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 3h10a5 5 0 0 1 5 5v5a1 1 0 0 1-1 1h-6a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5");
}

.s3_hfh6db {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m18 9a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="f5-gcfb5z"/><path class="s3_hfh6db"/></g>`,
		"fallback": "coolicons:window-minus-corner-bulk-round",
	});
}

export default Component;
