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
		"content": `<style>.pvft5ssvd {
  fill: currentColor;
  d: path("M21 22h-6v-7a3 3 0 1 0-6 0v7H3a1 1 0 0 1 0-2V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v13a1 1 0 0 1 0 2");
}
</style><path class="pvft5ssvd"/>`,
		"fallback": "coolicons:building-arch-fill",
	});
}

export default Component;
