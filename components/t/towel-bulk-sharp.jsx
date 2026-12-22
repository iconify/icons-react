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

.gdn3evbij {
  d: path("M4 7a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0v1h16V3a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V6H4Zm3 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m0 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}

.z6tmhlmqn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 20V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="z6tmhlmqn"/><path class="gdn3evbij"/></g>`,
		"fallback": "coolicons:towel-bulk-sharp",
	});
}

export default Component;
