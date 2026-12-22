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

.j4d9pibtv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 4a1 1 0 0 1 1 1v3.975a.9.9 0 0 0-.045-.272A.3.3 0 0 0 20.7 9a.72.72 0 0 1-.435.65c-.05.02-.101.027-.152.042A1 1 0 0 1 20 9.7h-2.809a.305.305 0 0 0-.3.296a3 3 0 0 0-2.435 1.405a1 1 0 0 1-.358.341q-.09.049-.177.102a1 1 0 0 1-.5.155a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72l-.045 4.505V19a2.95 2.95 0 0 0 .401 1.5a.998.998 0 0 1-.866 1.5H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z");
}

.oszte3b1b {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m14 5.126c.707.182 1.344.55 1.854 1.071l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0ZM16.999 15a2 2 0 0 0-1.748 1.028a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15Z");
}
</style><g class="cuyn6tgcc"><path class="j4d9pibtv"/><path class="oszte3b1b"/></g>`,
		"fallback": "coolicons:calendar-settings-corner-bulk-sharp",
	});
}

export default Component;
