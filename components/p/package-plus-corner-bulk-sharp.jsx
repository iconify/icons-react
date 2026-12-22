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

.old_u06au {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m15 10h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.rmnev6bqy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l2-4A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553l2 4c.07.139.106.292.106.447v3.53a1 1 0 0 1-1.5.866A2.95 2.95 0 0 0 18.169 12a2.96 2.96 0 0 0-1.368.245a3 3 0 0 0-1.111.834c-.302.36-.513.786-.618 1.244a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.244.618a3 3 0 0 0-.683 3.81a.998.998 0 0 1-.866 1.5H4a1 1 0 0 1-1-1V8c0-.155.036-.308.106-.447");
}
</style><g class="cuyn6tgcc"><path class="rmnev6bqy"/><path class="old_u06au"/></g>`,
		"fallback": "coolicons:package-plus-corner-bulk-sharp",
	});
}

export default Component;
