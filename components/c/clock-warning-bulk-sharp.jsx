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

.pziwt3c2z {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm7 8a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.zlogvtbox {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 15v3.421c0 .408-.248.775-.626.928A9.004 9.004 0 0 1 5.579 3.815A9.002 9.002 0 0 1 20 11.136a1 1 0 0 1-1.249.954A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15");
}
</style><g class="cuyn6tgcc"><path class="zlogvtbox"/><path class="pziwt3c2z"/></g>`,
		"fallback": "coolicons:clock-warning-bulk-sharp",
	});
}

export default Component;
