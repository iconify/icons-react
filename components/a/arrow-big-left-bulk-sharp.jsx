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

.o08xxtb8l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 9v6a1 1 0 0 1-1 1h-7v4a1.002 1.002 0 0 1-1.707.707l-8-8a1 1 0 0 1 0-1.414l8-8A1 1 0 0 1 13 4v4h7a1 1 0 0 1 1 1");
}

.ygxq49u6v {
  d: path("M21 15a1 1 0 0 1-1 1h-7v4a1.002 1.002 0 0 1-1.707.707l-8-8a1 1 0 0 1 0-1.414l8-8A1 1 0 0 1 13 4v4h7a1 1 0 0 1 1 1Zm-2-5h-7a1 1 0 0 1-1-1V6.414L5.414 12L11 17.586V15a1 1 0 0 1 1-1h7Z");
}
</style><g class="cuyn6tgcc"><path class="o08xxtb8l"/><path class="ygxq49u6v"/></g>`,
		"fallback": "coolicons:arrow-big-left-bulk-sharp",
	});
}

export default Component;
