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

.dkwlgvb5t {
  d: path("M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a6.9 6.9 0 0 1 2.503.461c.515.198.773.776.576 1.292a1 1 0 0 1-1.292.576A5 5 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M18 15.229a3 3 0 0 1 1.781-.604c.857 0 1.674.421 2.033 1.224a2.2 2.2 0 0 1 .186.901c-.001 1.587-1.757 2.865-3.027 3.606a9 9 0 0 1-.526.288a1 1 0 0 1-.894 0a11 11 0 0 1-1.653-1.032c-.9-.675-1.899-1.65-1.9-2.862c0-.614.245-1.209.719-1.609c.844-.71 2.095-.634 3.006-.095q.142.084.275.183");
}

.r0zs91_hg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8.919 15H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .806-3.262a6.9 6.9 0 0 1 2.233-2.51a6.9 6.9 0 0 1 3.15-1.18a6.9 6.9 0 0 1 3.337.422a1 1 0 0 1 .608 1.186A4.3 4.3 0 0 0 12 16.75c.001 1.393.667 2.577 1.628 3.545A1 1 0 0 1 12.919 22");
}
</style><g class="cuyn6tgcc"><path class="r0zs91_hg"/><path class="dkwlgvb5t"/></g>`,
		"fallback": "coolicons:user-heart-corner-bulk-round",
	});
}

export default Component;
