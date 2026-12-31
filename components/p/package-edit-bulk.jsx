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

.lw841gbpe {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m4 9c0-.265.105-.52.293-.707L11.586 12a2 2 0 0 1 2.828 0l.586.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 11 19H9a1 1 0 0 1-1-1Z");
}

.v96j0ibwm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4.106 5.553C4.643 4.478 5.652 3.001 7 3h10c1.348.001 2.357 1.478 2.894 2.553l1 2c.07.139.106.292.106.447v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447Z");
}
</style><g class="cuyn6tgcc"><path class="v96j0ibwm"/><path class="lw841gbpe"/></g>`,
		"fallback": "coolicons:package-edit-bulk",
	});
}

export default Component;
