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

.ivuufvvzs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 4h16a1 1 0 0 1 1 1v4a2 2 0 0 1-2 2h-1a7.003 7.003 0 0 0-6.496 9.626A1 1 0 0 1 10.577 22H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1");
}

.jnc4ucbdx {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3 5a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm-7 10v-.002a5 5 0 1 1 10-.003a5 5 0 0 1-10 .007Zm2.033.451a3 3 0 1 0 5.932-.902a3 3 0 0 0-5.932.902M19 19h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="ivuufvvzs"/><path class="jnc4ucbdx"/></g>`,
		"fallback": "coolicons:calendar-clock-corner-bulk-sharp",
	});
}

export default Component;
