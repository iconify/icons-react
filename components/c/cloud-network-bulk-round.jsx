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

.fiv7o8s6f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.667 12a3.668 3.668 0 0 1-.7-7.267A4.7 4.7 0 0 1 9.88 2.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 16 12Z");
}

.ytv19kmiu {
  d: path("M13 11v3h2c2.465 0 4.564 1.8 4.943 4.236a2 2 0 1 1-2.021.079A3.006 3.006 0 0 0 15 16h-2v2.267a2.001 2.001 0 1 1-2 0V16H9a3.01 3.01 0 0 0-2.922 2.315a1.998 1.998 0 1 1-3.027 2.133a2 2 0 0 1 1.006-2.212A5.006 5.006 0 0 1 9 14h2v-3a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="fiv7o8s6f"/><path class="ytv19kmiu"/></g>`,
		"fallback": "coolicons:cloud-network-bulk-round",
	});
}

export default Component;
