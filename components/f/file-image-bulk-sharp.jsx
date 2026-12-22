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

.dwug7jmxs {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414ZM7.158 9.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m.135 5.072a1 1 0 0 1 1.414 0L10 15.586l3.293-3.293a1 1 0 0 1 1.414 0l5 5a.999.999 0 1 1-1.414 1.414L14 14.414l-3.293 3.293a1 1 0 0 1-1.414 0L8 16.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414Z");
}

.y7hl_mbmd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="y7hl_mbmd"/><path class="dwug7jmxs"/></g>`,
		"fallback": "coolicons:file-image-bulk-sharp",
	});
}

export default Component;
