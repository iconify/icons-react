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
		"content": `<style>.kuxl6dban {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c1 0 1.927-.12 2.751-.333M15 12V6M3 11c0 1.657 2.686 3 6 3c.854 0 1.667-.089 2.403-.25M16 16l4 4m0-4l-4 4");
}
</style><path class="kuxl6dban"/>`,
		"fallback": "coolicons:database-close-corner-round",
	});
}

export default Component;
