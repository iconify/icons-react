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

.kaucykbee {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.886 20H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v1.797a1 1 0 0 1-1.499.867A4.95 4.95 0 0 0 18.227 11h-.454A5 5 0 0 0 13 15.943c-.012.4.059.798.208 1.169l.607 1.517A1 1 0 0 1 12.886 20");
}

.kx89yob9q {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.749 0 1.737-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.748 11.665 15.317 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01m10.812 8.822A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="kaucykbee"/><path class="kx89yob9q"/></g>`,
		"fallback": "coolicons:mail-help-corner-bulk-round",
	});
}

export default Component;
