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
		"content": `<style>.ats8ls68l {
  d: path("M2.005 5.798a3.98 3.98 0 0 1 1.167-2.626a3.9 3.9 0 0 1 1.271-.857A4 4 0 0 1 6 2a1 1 0 0 1 0 2c-.534 0-1.039.206-1.414.586c-.378.378-.589.88-.586 1.414a1 1 0 0 1-2 0q0-.101.005-.202M11 6a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4Zm2 0v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3a2 2 0 0 0-2 2m-3 13a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1Zm10.828 1.828A3.97 3.97 0 0 1 18 22a1 1 0 0 1 0-2c.534 0 1.039-.206 1.414-.586c.378-.377.589-.88.586-1.414a1 1 0 0 1 2 0a3.96 3.96 0 0 1-1.172 2.828");
}

.cuyn6tgcc {
  fill: currentColor;
}

.q64k_cb3x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 6a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="q64k_cb3x"/><path class="ats8ls68l"/></g>`,
		"fallback": "coolicons:square-dashed-square-top-right-arrow-up-right-bulk-round",
	});
}

export default Component;
