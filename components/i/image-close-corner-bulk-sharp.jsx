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

.pitg69p1r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 1 1v9.121a1 1 0 0 1-1.249.969A3 3 0 0 0 20 13h-3.981A2.993 2.993 0 0 0 13 16.019V20c-.002.252.028.507.09.751A1 1 0 0 1 12.121 22H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}

.w3pp8xbvc {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l5-5a1 1 0 0 1 1.414 0l3.786 3.786a.999.999 0 1 1-1.414 1.414L8 12.414l-4.293 4.293a.999.999 0 1 1-1.414-1.414m14.414 0L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="pitg69p1r"/><path class="w3pp8xbvc"/></g>`,
		"fallback": "coolicons:image-close-corner-bulk-sharp",
	});
}

export default Component;
