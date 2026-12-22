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
		"content": `<style>.tn7e998yr {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM2 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H4v1a1 1 0 0 1-2 0Zm9-1c2.555.001 3.999 1.445 4 4c-.001 2.555-1.445 3.999-4 4h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm5 1a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2h-3v1h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0ZM4 16v2h1a1 1 0 0 0 0-2Zm7 0v4c1.441 0 2-.559 2-2s-.559-2-2-2");
}
</style><path class="tn7e998yr"/>`,
		"fallback": "coolicons:file-pdf-fill-sharp",
	});
}

export default Component;
