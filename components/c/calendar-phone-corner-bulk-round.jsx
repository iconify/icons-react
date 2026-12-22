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

.k6-tamccs {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0M4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m9.889 4h.444c.601 0 1.172.206 1.65.565c.477.358.835.845 1.057 1.397c.349.875.522 2.062-.182 2.815l.809.809c.531-.503 1.284-.697 2-.697h.444c.697 0 1.226.479 1.523 1.073c.264.528.366 1.119.366 1.705v.444A1.89 1.89 0 0 1 20.111 22a8 8 0 0 1-3.157-.638a8 8 0 0 1-2.578-1.738a8 8 0 0 1-1.738-2.578A8 8 0 0 1 12 13.889A1.89 1.89 0 0 1 13.889 12");
}

.w1ggfmyuq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 4a5 5 0 0 1 5 4.96a1 1 0 0 0-.045-.257A.3.3 0 0 0 20.7 9a.7.7 0 0 1-.7.7h-5.456a.306.306 0 0 0-.293.3h-.362a3.88 3.88 0 0 0-2.753 1.134A3.87 3.87 0 0 0 10 13.93a10 10 0 0 0 .467 3.024a10 10 0 0 0 1.352 2.735a1 1 0 0 1 .181.573V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z");
}
</style><g class="cuyn6tgcc"><path class="w1ggfmyuq"/><path class="k6-tamccs"/></g>`,
		"fallback": "coolicons:calendar-phone-corner-bulk-round",
	});
}

export default Component;
