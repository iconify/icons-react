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

.di8pwgb4f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 9a4 4 0 1 1 8 0a4 4 0 0 1-8 0m9 9H7a1 1 0 0 1-.69-1.724a8.25 8.25 0 0 1 11.38 0A1 1 0 0 1 17 18");
}

.v1rjfz_la {
  d: path("M2.393 5.053a5 5 0 0 1 1.071-1.589A5 5 0 0 1 7 2a1 1 0 0 1 0 2a2.98 2.98 0 0 0-2.121.879A2.98 2.98 0 0 0 4 7a1 1 0 0 1-2 0a5 5 0 0 1 .393-1.947m16.554-2.66a5 5 0 0 1 1.589 1.071A5 5 0 0 1 22 7a1 1 0 0 1-2 0a2.98 2.98 0 0 0-.879-2.121A2.98 2.98 0 0 0 17 4a1 1 0 0 1 0-2a5 5 0 0 1 1.947.393M8.936 14.59A8.2 8.2 0 0 1 12 14a8.2 8.2 0 0 1 3.064.59a8.2 8.2 0 0 1 2.626 1.686a1 1 0 1 1-1.38 1.448a6.2 6.2 0 0 0-1.989-1.277A6.2 6.2 0 0 0 12 16a6.2 6.2 0 0 0-2.321.447a6.2 6.2 0 0 0-1.989 1.277a1 1 0 1 1-1.38-1.448a8.2 8.2 0 0 1 2.626-1.686m-3.883 7.017a5 5 0 0 1-1.589-1.071A5 5 0 0 1 2 17a1 1 0 0 1 2 0a2.98 2.98 0 0 0 .879 2.121A2.98 2.98 0 0 0 7 20a1 1 0 0 1 0 2a5 5 0 0 1-1.947-.393m16.554-2.66a5 5 0 0 1-1.071 1.589A5 5 0 0 1 17 22a1 1 0 0 1 0-2a2.98 2.98 0 0 0 2.121-.879A2.98 2.98 0 0 0 20 17a1 1 0 0 1 2 0a5 5 0 0 1-.393 1.947");
}
</style><g class="cuyn6tgcc"><path class="di8pwgb4f"/><path class="v1rjfz_la"/></g>`,
		"fallback": "coolicons:scan-user-bulk-round",
	});
}

export default Component;
