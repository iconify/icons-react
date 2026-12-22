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
		"content": `<style>.b-yja8bmt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m11.316 10.051l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u84uxbc_a {
  d: path("M2.005 5.798a3.98 3.98 0 0 1 1.167-2.626a3.9 3.9 0 0 1 1.271-.857A4 4 0 0 1 6 2a1 1 0 0 1 0 2c-.534 0-1.039.206-1.414.586c-.378.378-.589.88-.586 1.414a1 1 0 0 1-2 0q0-.101.005-.202M14 4h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m6.828-.828A3.97 3.97 0 0 1 22 6a1 1 0 0 1-2 0c0-.534-.206-1.039-.586-1.414A1.97 1.97 0 0 0 18 4a1 1 0 0 1 0-2c1.066 0 2.078.415 2.828 1.172M4 10v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0m7.316.051l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265m2.869 7.342l.921-1.84a1 1 0 0 1 .447-.447l1.84-.921l-4.812-1.604ZM5.4 21.956a4 4 0 0 1-2.228-1.128A3.97 3.97 0 0 1 2 18a1 1 0 0 1 2 0c0 .534.206 1.039.586 1.414c.377.378.88.589 1.414.586a1 1 0 0 1 0 2q-.302 0-.6-.044");
}
</style><g class="cuyn6tgcc"><path class="b-yja8bmt"/><path class="u84uxbc_a"/></g>`,
		"fallback": "coolicons:square-dashed-cursor-bulk-round",
	});
}

export default Component;
