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

.dps1bdb-x {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.75 0 1.738-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.749 11.665 15.316 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01m12.575 8.979l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375");
}

.zjzn0oesx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 12.875a3.007 3.007 0 0 0-5.024 1.334a1 1 0 0 1-.231.416c-.188.203-.386.401-.661.476A3 3 0 0 0 12 18v.011a3 3 0 0 0 .09.74A1 1 0 0 1 11.121 20H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3.336a1.002 1.002 0 0 1-1.707.707Z");
}
</style><g class="cuyn6tgcc"><path class="zjzn0oesx"/><path class="dps1bdb-x"/></g>`,
		"fallback": "coolicons:mail-sparkle-corner-bulk-round",
	});
}

export default Component;
