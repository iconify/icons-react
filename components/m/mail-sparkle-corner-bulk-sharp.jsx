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
		"content": `<style>.alsbokbev {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 12.875a3.007 3.007 0 0 0-5.024 1.334a1 1 0 0 1-.231.416c-.188.203-.386.401-.661.476A3 3 0 0 0 12 18v.011a3 3 0 0 0 .09.74A1 1 0 0 1 11.121 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7.336a1.002 1.002 0 0 1-1.707.707Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.phy8r-bga {
  d: path("M3.707 4.293L9.414 10h5.172l5.707-5.707a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414M14.986 17l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375l.001-.003a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375l-.001.003a1 1 0 0 1-2 0l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L14.986 19a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="alsbokbev"/><path class="phy8r-bga"/></g>`,
		"fallback": "coolicons:mail-sparkle-corner-bulk-sharp",
	});
}

export default Component;
