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
		"content": `<style>.cbo1qxbaf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c1.796 0 3.407-.394 4.507-1.019M15 11.236V6M3 11c0 1.657 2.686 3 6 3s6-1.343 6-3m3 4v3m0 3h.01");
}
</style><path class="cbo1qxbaf"/>`,
		"fallback": "coolicons:database-warning-corner-round",
	});
}

export default Component;
