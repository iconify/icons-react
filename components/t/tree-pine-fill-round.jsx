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
		"content": `<style>.iy9jsg2gu {
  fill: currentColor;
  d: path("m7.937 4.97l2.189-1.751a3 3 0 0 1 3.748 0l2.189 1.751a1.7 1.7 0 0 1-.01 2.669l2.24 2.24a1.828 1.828 0 0 1-.916 3.084l2.916 2.916A1.827 1.827 0 0 1 19 19h-6v2a1 1 0 0 1-2 0v-2H5a1.827 1.827 0 0 1-1.293-3.121l2.916-2.916a1.829 1.829 0 0 1-.916-3.084l2.24-2.24a1.702 1.702 0 0 1-.01-2.669");
}
</style><path class="iy9jsg2gu"/>`,
		"fallback": "coolicons:tree-pine-fill-round",
	});
}

export default Component;
