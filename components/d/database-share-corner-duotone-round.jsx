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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.lo5ean2fo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 9C5.686 9 3 7.657 3 6s2.686-3 6-3s6 1.343 6 3s-2.686 3-6 3");
}

.y9li9r7ai {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c.704 0 1.379-.061 2-.172m4-7.7V6M3 11c0 1.657 2.686 3 6 3a11 11 0 0 0 2.881-.368M17 15h4v4m0-4l-6 6");
}
</style><g class="ft5dv1b6b"><path class="lo5ean2fo"/><path class="y9li9r7ai"/></g>`,
		"fallback": "coolicons:database-share-corner-duotone-round",
	});
}

export default Component;
