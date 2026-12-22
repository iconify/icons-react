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
		"content": `<style>.o_ove_k7u {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM2 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H4v1a1 1 0 0 1-2 0Zm7 6v-6a1 1 0 0 1 2 0v2h2v-2a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2h-2v2a1 1 0 0 1-2 0m8-7h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0v-6a1 1 0 0 1 1-1M4 16v2h1a1 1 0 0 0 0-2Zm14 2h1a1 1 0 0 0 0-2h-1Z");
}
</style><path class="o_ove_k7u"/>`,
		"fallback": "coolicons:file-php-fill",
	});
}

export default Component;
