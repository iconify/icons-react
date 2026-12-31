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
		"content": `<style>.cgrhy1b9o {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m13.293 13.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.jc3mv5ioi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4h12a3 3 0 0 1 3 3v4.529a1 1 0 0 1-1.499.867A3 3 0 0 0 18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="jc3mv5ioi"/><path class="cgrhy1b9o"/></g>`,
		"fallback": "coolicons:calendar-download-corner-bulk",
	});
}

export default Component;
