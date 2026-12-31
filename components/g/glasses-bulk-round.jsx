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

.hfkdjexar {
  d: path("M4.054 14.428a3.002 3.002 0 0 0 5.878 1.208A3 3 0 0 0 4.081 14.3l-.018.087zm.826-3.958A5.004 5.004 0 0 1 11.901 14h.198a5.007 5.007 0 0 1 7.021-3.53l-.767-3.674A1 1 0 0 0 17.374 6H16a1 1 0 0 1 0-2h1.374a3 3 0 0 1 2.937 2.387l1.557 7.464a5 5 0 0 1-6.403 5.907A5 5 0 0 1 12.099 16h-.198a5.002 5.002 0 1 1-9.769-2.149l1.557-7.464A3 3 0 0 1 6.626 4H8a1 1 0 0 1 0 2H6.626a1 1 0 0 0-.979.796Zm15.066 3.959l-.009-.042l-.018-.087a3.002 3.002 0 0 0-5.851 1.336a3 3 0 0 0 5.878-1.207");
}

.o01ft9pwn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 15a5 5 0 1 1 10.001.001A5 5 0 0 1 2 15m10 0a5 5 0 1 1 10.001.001A5 5 0 0 1 12 15");
}
</style><g class="cuyn6tgcc"><path class="o01ft9pwn"/><path class="hfkdjexar"/></g>`,
		"fallback": "coolicons:glasses-bulk-round",
	});
}

export default Component;
