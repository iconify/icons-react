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

.e6y10uz-w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m6.531 11.977V19a2.95 2.95 0 0 0 .401 1.5a.998.998 0 0 1-.866 1.5H3a1 1 0 0 1-1-1c-.002-.971.2-1.931.593-2.819a6.9 6.9 0 0 1 1.677-2.342a6.9 6.9 0 0 1 2.485-1.467a7 7 0 0 1 2.86-.346l.046.005a1 1 0 0 1 .91 1.006Zm0-3.949l-.861-.019c-.306-.006-.412-.009-.413-.007l.076.006l.198.015l.04.005Z");
}

.r3qihcb4n {
  d: path("m19.854 14.197l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071M2 21c0-1.862.731-3.636 2.05-4.95a7 7 0 0 1 2.225-1.5A6.9 6.9 0 0 1 9 14c.216 0 .434.003.649.03a1 1 0 1 1-.254 1.984C9.265 15.997 9.131 16 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0m13.283-5.028l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><g class="cuyn6tgcc"><path class="e6y10uz-w"/><path class="r3qihcb4n"/></g>`,
		"fallback": "coolicons:user-settings-corner-bulk-round",
	});
}

export default Component;
