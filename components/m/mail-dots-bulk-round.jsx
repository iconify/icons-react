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

.hgac_ybbz {
  d: path("m4.424 6.01l3.283 3.283C8.263 9.848 9.251 10 10 10h4c.749 0 1.737-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.748 11.665 15.317 12 14 12h-4c-1.317 0-2.748-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01M8 15h.01a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H16a1 1 0 0 1 0-2");
}

.kxv0ujoic {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 20H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20");
}
</style><g class="cuyn6tgcc"><path class="kxv0ujoic"/><path class="hgac_ybbz"/></g>`,
		"fallback": "coolicons:mail-dots-bulk-round",
	});
}

export default Component;
