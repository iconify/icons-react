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

.y1lrq5byr {
  d: path("M5.76 6.341L11 9.397V8.5a2.501 2.501 0 0 1 3.76-2.159l6 3.5a2.5 2.5 0 0 1 0 4.318l-6 3.5A2.5 2.5 0 0 1 11 15.5v-.897l-5.24 3.056A2.5 2.5 0 0 1 2 15.5v-7a2.501 2.501 0 0 1 3.76-2.159m7.992 1.727A.501.501 0 0 0 13 8.5v7a.501.501 0 0 0 .752.432l6-3.5a.5.5 0 0 0 0-.864Zm-9 0A.501.501 0 0 0 4 8.5v7a.501.501 0 0 0 .752.432l6-3.5a.5.5 0 0 0 0-.864Z");
}

.zmrmmwbku {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.76 6.341L11 9.397V8.5a2.501 2.501 0 0 1 3.76-2.159l6 3.5a2.5 2.5 0 0 1 0 4.318l-6 3.5A2.5 2.5 0 0 1 11 15.5v-.897l-5.24 3.056A2.5 2.5 0 0 1 2 15.5v-7a2.501 2.501 0 0 1 3.76-2.159");
}
</style><g class="cuyn6tgcc"><path class="zmrmmwbku"/><path class="y1lrq5byr"/></g>`,
		"fallback": "coolicons:fast-forward-bulk",
	});
}

export default Component;
