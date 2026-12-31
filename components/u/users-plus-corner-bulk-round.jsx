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

.rgcvmac_s {
  d: path("M14 3a1 1 0 0 1 1-1a4.9 4.9 0 0 1 1.946.393a5 5 0 0 1 1.589 1.072A4.97 4.97 0 0 1 20 7a4.9 4.9 0 0 1-.393 1.946a5.03 5.03 0 0 1-2.661 2.661A4.9 4.9 0 0 1 15 12a1 1 0 0 1 0-2a3 3 0 1 0 0-6a1 1 0 0 1-1-1M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a6.9 6.9 0 0 1 3.162.753a1 1 0 1 1-.904 1.784A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M19 19v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2Z");
}

.udp7xfbnx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8.347 15H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .895-3.425a6.9 6.9 0 0 1 2.457-2.549a6.9 6.9 0 0 1 3.393-1.021a6.9 6.9 0 0 1 3.459.769a1 1 0 0 1 .355 1.473a3.004 3.004 0 0 0 .45 4.004a.996.996 0 0 1 .087 1.411a1 1 0 0 1-.749.338");
}
</style><g class="cuyn6tgcc"><path class="udp7xfbnx"/><path class="rgcvmac_s"/></g>`,
		"fallback": "coolicons:users-plus-corner-bulk-round",
	});
}

export default Component;
