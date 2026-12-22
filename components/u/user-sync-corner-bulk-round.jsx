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

.h79a3bzfy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8 9v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .789-3.228a6.9 6.9 0 0 1 2.189-2.501a6.9 6.9 0 0 1 3.1-1.209a6.94 6.94 0 0 1 3.309.355c.453.164.725.628.647 1.104A3 3 0 0 0 12 16");
}

.oapdi87da {
  d: path("M20.01 13.856A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589M2 21a7 7 0 0 1 2.959-5.716a7 7 0 0 1 6.373-.886a1 1 0 1 1-.664 1.886a5 5 0 0 0-5.204 1.18A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0m13.99 1.144A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><g class="cuyn6tgcc"><path class="h79a3bzfy"/><path class="oapdi87da"/></g>`,
		"fallback": "coolicons:user-sync-corner-bulk-round",
	});
}

export default Component;
