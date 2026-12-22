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

.tkbarv1ym {
  d: path("M15 16a3 3 0 1 1 6 0a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14c.925-.002 1.84.18 2.693.537a1 1 0 1 1-.768 1.846A5 5 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M17 16h2a1 1 0 0 0-2 0");
}

.wgj20vmts {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8.227 8.843c-.152.367-.229.76-.227 1.157v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .826-3.298A6.9 6.9 0 0 1 5.11 15.18a6.9 6.9 0 0 1 3.208-1.146a6.9 6.9 0 0 1 3.369.5a1 1 0 0 1 .541 1.307Z");
}
</style><g class="cuyn6tgcc"><path class="wgj20vmts"/><path class="tkbarv1ym"/></g>`,
		"fallback": "coolicons:user-lock-corner-bulk-sharp",
	});
}

export default Component;
