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
		"content": `<style>.kxjl5cb4a {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM4 17h1v-2a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2H4v2a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm7-3a1 1 0 0 1 0 2v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 0-2Zm4.5 2.001c.239-.412.402-.868.551-1.317A1.001 1.001 0 0 1 18 15v6a1 1 0 0 1-2 0v-2.832a1.57 1.57 0 0 1-1 0V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.949-.316c.149.449.312.905.551 1.317M21 20a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Z");
}
</style><path class="kxjl5cb4a"/>`,
		"fallback": "coolicons:file-html-fill-round",
	});
}

export default Component;
