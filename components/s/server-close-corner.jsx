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
		"content": `<style>.dc8wjz_pq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><path class="dc8wjz_pq"/>`,
		"fallback": "coolicons:server-close-corner",
	});
}

export default Component;
