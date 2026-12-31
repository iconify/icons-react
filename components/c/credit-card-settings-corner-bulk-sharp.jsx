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

.u9a0v3b1n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 4a1 1 0 0 1 1 1v3.975a.9.9 0 0 0-.045-.272A.3.3 0 0 0 21.7 9a.7.7 0 0 1-.7.7h-3.809a.305.305 0 0 0-.3.296a3 3 0 0 0-2.435 1.405a1 1 0 0 1-.358.341q-.09.049-.177.102a1 1 0 0 1-.5.155a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72l-.045 4.505V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z");
}

.w4lp4gblz {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m15 5.126c.707.182 1.344.55 1.854 1.071l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0ZM9.537 14a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm7.462 1a2 2 0 0 0-1.748 1.028a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15Z");
}
</style><g class="cuyn6tgcc"><path class="u9a0v3b1n"/><path class="w4lp4gblz"/></g>`,
		"fallback": "coolicons:credit-card-settings-corner-bulk-sharp",
	});
}

export default Component;
