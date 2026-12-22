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

.fb3_7cryt {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m5 8c0-.265.105-.52.293-.707L11.586 11a2 2 0 0 1 2.828 0l.586.586c.501.5.7 1.228.523 1.914A2 2 0 0 1 15 15.414l-3.293 3.293A1 1 0 0 1 11 19H9a1 1 0 0 1-1-1Z");
}

.hth-47bqt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 18a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3Z");
}
</style><g class="cuyn6tgcc"><path class="hth-47bqt"/><path class="fb3_7cryt"/></g>`,
		"fallback": "coolicons:window-edit-bulk",
	});
}

export default Component;
