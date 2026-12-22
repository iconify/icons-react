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
		"content": `<style>.ap71i-z_r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.707 20.707a3.121 3.121 0 1 1-4.414-4.414l4.561-4.561a6.386 6.386 0 0 1 8.517-7.66a.998.998 0 0 1 .336 1.635L15.414 7L17 8.586l1.293-1.293a1 1 0 0 1 1.635.336c.304.753.459 1.559.457 2.371a6.386 6.386 0 0 1-8.117 6.146Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ovsjvfbnf {
  d: path("M16.707 5.707L15.414 7L17 8.586l1.293-1.293a1 1 0 0 1 1.635.336c.304.753.459 1.559.457 2.371a6.38 6.38 0 0 1-4.014 5.928a6.3 6.3 0 0 1-2.371.457a6.3 6.3 0 0 1-2.371-.457a.998.998 0 1 1 .742-1.856a4.39 4.39 0 0 0 4.076-.435a4.38 4.38 0 0 0 1.938-3.608l-.678.678a1 1 0 0 1-1.414 0l-3-3a1 1 0 0 1 0-1.414l.678-.678a4.39 4.39 0 0 0-3.61 1.941a4.38 4.38 0 0 0-.433 4.073a.998.998 0 1 1-1.856.742A6.3 6.3 0 0 1 7.615 10A6.38 6.38 0 0 1 14 3.615a6.3 6.3 0 0 1 2.371.457a.998.998 0 0 1 .336 1.635");
}
</style><g class="cuyn6tgcc"><path class="ap71i-z_r"/><path class="ovsjvfbnf"/></g>`,
		"fallback": "coolicons:wrench-bulk-sharp",
	});
}

export default Component;
