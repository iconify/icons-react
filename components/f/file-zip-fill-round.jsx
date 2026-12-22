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
		"content": `<style>.hfmr_uf-e {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM8 14a1 1 0 0 1 .832 1.555L5.869 20H8a1 1 0 0 1 0 2H4a1 1 0 0 1-.832-1.555L6.131 16H4a1 1 0 0 1 0-2Zm5 7a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm2-6a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0Zm2 1v2h1a1 1 0 0 0 0-2Z");
}
</style><path class="hfmr_uf-e"/>`,
		"fallback": "coolicons:file-zip-fill-round",
	});
}

export default Component;
