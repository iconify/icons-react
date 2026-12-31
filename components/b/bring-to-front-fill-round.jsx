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
		"content": `<style>.g5l-s_b_k {
  fill: currentColor;
  d: path("M5 4a.997.997 0 0 0-1 1v4a1 1 0 0 1 0 2a2 2 0 0 1-2-2V5a3 3 0 0 1 3-3h4a2 2 0 0 1 2 2a1 1 0 0 1-2 0Zm5 3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3m12 8v4a3 3 0 0 1-3 3h-4a2 2 0 0 1-2-2a1 1 0 0 1 2 0h4a1 1 0 0 0 1-1v-4a1 1 0 0 1 0-2a2 2 0 0 1 2 2");
}
</style><path class="g5l-s_b_k"/>`,
		"fallback": "coolicons:bring-to-front-fill-round",
	});
}

export default Component;
