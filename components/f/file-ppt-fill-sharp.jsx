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
		"content": `<style>.q2e5lfbhl {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM2 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H4v1a1 1 0 0 1-2 0Zm8-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0v-6a1 1 0 0 1 1-1m11 2h-1v5a1 1 0 0 1-2 0v-5h-1a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2M4 16v2h1a1 1 0 0 0 0-2Zm7 2h1a1 1 0 0 0 0-2h-1Z");
}
</style><path class="q2e5lfbhl"/>`,
		"fallback": "coolicons:file-ppt-fill-sharp",
	});
}

export default Component;
