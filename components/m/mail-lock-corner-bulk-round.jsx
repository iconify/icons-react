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
		"content": `<style>.co3ki6jgx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.227 11h-.454a5.01 5.01 0 0 0-4.775 4.723c-.01.177-.067.349-.165.497A5 5 0 0 0 12 19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v1.797a1 1 0 0 1-1.499.867A4.95 4.95 0 0 0 18.227 11");
}

.cuyn6tgcc {
  fill: currentColor;
}

.g91_3jgum {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.749 0 1.737-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.748 11.665 15.317 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01M21 16.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM19 16a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="co3ki6jgx"/><path class="g91_3jgum"/></g>`,
		"fallback": "coolicons:mail-lock-corner-bulk-round",
	});
}

export default Component;
