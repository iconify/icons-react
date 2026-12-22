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

.oq_nz6b2a {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m-1.293 10.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}

.z49o61nfb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8a5.005 5.005 0 0 1 4.886 3.933a1 1 0 0 1-.705 1.176a2.96 2.96 0 0 0-1.307.767l-1.292 1.292a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.168.168A1 1 0 0 1 12.336 22H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="z49o61nfb"/><path class="oq_nz6b2a"/></g>`,
		"fallback": "coolicons:lock-check-corner-bulk-round",
	});
}

export default Component;
