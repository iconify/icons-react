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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.m28xq4b_t {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm5 10.838l1.051-3.154a1 1 0 1 1 1.898.632l-2 6a1 1 0 0 1-1.898 0l-2-6A.999.999 0 0 1 17.2 14.02c.35.072.636.325.749.664Zm-14.617-.625a1 1 0 0 1 1.234 0l.397-2.377a.999.999 0 1 1 1.972.328l-1 6a.999.999 0 0 1-1.935.152L5 21.162l-.051.154a1 1 0 0 1-1.935-.152l-1-6a.999.999 0 1 1 1.972-.328ZM9 17a3 3 0 1 1 6 0v4a1 1 0 0 1-2 0v-1h-2v1a1 1 0 0 1-2 0Zm4 1v-1a1 1 0 0 0-2 0v1Z");
}

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="m28xq4b_t"/></g>`,
		"fallback": "coolicons:file-wav-bulk-round",
	});
}

export default Component;
