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

.sh00d-bje {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 10a4.995 4.995 0 0 1 3.753-4.842a.998.998 0 0 1 1.249.937c.024.763.337 1.486.877 2.025l3 3.001a2.99 2.99 0 0 0 2.997.748a1 1 0 0 1 1.001.25c.278.28.609.501.974.652c.364.152.755.23 1.149.229a1 1 0 0 1 1 1v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z");
}

.xdtnirixz {
  d: path("M14.414 5H15a4.98 4.98 0 0 1 3.536 1.464A5 5 0 0 1 20 10a1 1 0 0 1-2 0a3.004 3.004 0 0 0-3-3h-.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414Z");
}
</style><g class="cuyn6tgcc"><path class="sh00d-bje"/><path class="xdtnirixz"/></g>`,
		"fallback": "coolicons:rotate-left-bulk-round",
	});
}

export default Component;
