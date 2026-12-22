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
		"content": `<style>.c8ehz4g1x {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.75 0 1.738-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.749 11.665 15.316 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01m11.283 11.283L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.zixq_ebnr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m20.559 13.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3a1 1 0 0 1-1 1q-.222-.002-.441.028");
}
</style><g class="cuyn6tgcc"><path class="zixq_ebnr"/><path class="c8ehz4g1x"/></g>`,
		"fallback": "coolicons:mail-check-corner-bulk-round",
	});
}

export default Component;
