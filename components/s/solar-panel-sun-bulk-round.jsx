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

.mpywgmbde {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 2h4a1 1 0 0 1 1 1a3 3 0 1 1-6 0a1 1 0 0 1 1-1m8 10a1 1 0 0 1 .97.757l2 8A.998.998 0 0 1 20 22H4a.998.998 0 0 1-.97-1.243l2-8A1 1 0 0 1 6 12Z");
}

.wnp_9acze {
  d: path("M5 4a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Zm14-2a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Zm-1.343 5.243a1.002 1.002 0 0 1-.448 1.673a1 1 0 0 1-.966-.259l-1.415-1.414a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0Zm-9.9 1.414a1 1 0 0 1-1.414-1.414l1.414-1.415a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415ZM13 9a1 1 0 0 1-2 0V8a1 1 0 0 1 2 0Zm-2.367 7h2.734l-.359-2.876a.999.999 0 1 1 1.984-.248L15.383 16H19a1 1 0 0 1 0 2h-3.367l.359 2.876a.999.999 0 1 1-1.984.248L13.617 18h-3.234l-.391 3.124a.999.999 0 1 1-1.984-.248L8.367 18H5a1 1 0 0 1 0-2h3.617l.391-3.124a.999.999 0 1 1 1.984.248Z");
}
</style><g class="cuyn6tgcc"><path class="mpywgmbde"/><path class="wnp_9acze"/></g>`,
		"fallback": "coolicons:solar-panel-sun-bulk-round",
	});
}

export default Component;
