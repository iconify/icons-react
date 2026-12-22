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

.fn8ndehmy {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM7.158 9.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-.865 6.072a2.41 2.41 0 0 1 3.414 0a.414.414 0 0 0 .586 0l2-2a2.414 2.414 0 0 1 3.414 0l4 4a.999.999 0 1 1-1.414 1.414l-4-4a.414.414 0 0 0-.586 0l-2 2a2.41 2.41 0 0 1-3.414 0a.414.414 0 0 0-.586 0l-2 2a.999.999 0 1 1-1.414-1.414Z");
}

.vn5g6zbpx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="vn5g6zbpx"/><path class="fn8ndehmy"/></g>`,
		"fallback": "coolicons:file-image-bulk",
	});
}

export default Component;
