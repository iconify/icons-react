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

.jqe9g2_4n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8.875 12.525l.049.049c.213.213.319.511.288.811q-.028.27-.009.54A1 1 0 0 1 12.206 22H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .85-3.344a6.9 6.9 0 0 1 2.344-2.531a6.9 6.9 0 0 1 3.273-1.104a6.9 6.9 0 0 1 3.402.592a1.004 1.004 0 0 1 .475 1.381a3.005 3.005 0 0 0 .531 3.531");
}

.y9uylybey {
  d: path("M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a6.9 6.9 0 0 1 2.876.616a1 1 0 0 1-.822 1.824A4.95 4.95 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725m16.344-3.422l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0");
}
</style><g class="cuyn6tgcc"><path class="jqe9g2_4n"/><path class="y9uylybey"/></g>`,
		"fallback": "coolicons:user-star-corner-bulk-round",
	});
}

export default Component;
