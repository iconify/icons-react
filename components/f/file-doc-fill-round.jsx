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
		"content": `<style>.wf_89wbhw {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM4 14c2.555.001 3.999 1.445 4 4c-.001 2.555-1.445 3.999-4 4H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm11 3v2a3 3 0 1 1-6 0v-2a3 3 0 1 1 6 0m3 0v2c0 .548.452.994 1 1h2a1 1 0 0 1 0 2h-2a3.01 3.01 0 0 1-3-3v-2a3.01 3.01 0 0 1 3-3h2a1 1 0 0 1 0 2h-2a1.01 1.01 0 0 0-1 1M4 16v4c1.441 0 2-.559 2-2s-.559-2-2-2m9 3v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="wf_89wbhw"/>`,
		"fallback": "coolicons:file-doc-fill-round",
	});
}

export default Component;
