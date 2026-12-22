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

.j24sg-54o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 12c.265 0 .52.105.707.293L10.414 14h3.172l1.707-1.707A1 1 0 0 1 16 12h5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z");
}

.riz6sbc9n {
  d: path("m11.292 11.707l-2.999-3a.999.999 0 1 1 1.414-1.414L11 8.586V3a1 1 0 0 1 2 0v5.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0Zm10.656.976l.001.001A1 1 0 0 1 22 13v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-8a1 1 0 0 1 .051-.316l2-6a1.001 1.001 0 0 1 1.898.632L4.387 12H8c.265 0 .52.105.707.293L10.414 14h3.172l1.707-1.707A1 1 0 0 1 16 12h3.613l-1.562-4.684A.999.999 0 0 1 19.2 6.02c.35.072.636.325.749.664ZM20 14h-3.586l-1.707 1.707A1 1 0 0 1 14 16h-4a1 1 0 0 1-.707-.293L7.586 14H4v6h16Z");
}
</style><g class="cuyn6tgcc"><path class="j24sg-54o"/><path class="riz6sbc9n"/></g>`,
		"fallback": "coolicons:inbox-download-bulk-sharp",
	});
}

export default Component;
