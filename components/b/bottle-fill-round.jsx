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
		"content": `<style>.r_2p8ab6z {
  fill: currentColor;
  d: path("M15 7c0 .591.656 1.279 1.028 1.707c.22.254.441.508.648.773C17.492 10.523 18 11.643 18 13v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-5c0-1.357.508-2.477 1.324-3.52c.207-.265.428-.519.648-.773C8.344 8.279 9 7.591 9 7V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Zm-4.172 1C10.174 9.885 8.001 10.805 8 13h8c-.001-2.195-2.175-3.115-2.828-5Z");
}
</style><path class="r_2p8ab6z"/>`,
		"fallback": "coolicons:bottle-fill-round",
	});
}

export default Component;
