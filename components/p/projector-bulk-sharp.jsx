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

.ecrtbzbnv {
  d: path("M9.393 6.053a5.001 5.001 0 1 1 9.213 3.896a5.001 5.001 0 0 1-9.213-3.896m1.842 3.114a3.002 3.002 0 0 0 5.529-2.334a3.001 3.001 0 0 0-5.529 2.334M14.01 7a1 1 0 0 1 0 2H14a1 1 0 0 1 0-2ZM8 14a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0Z");
}

.gts-e_bwb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.099 7a5.003 5.003 0 0 1 9.802 0H21a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2.382l.276.553a1 1 0 1 1-1.788.894L16.382 19H7.618l-.724 1.447a1 1 0 1 1-1.788-.894L5.382 19H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="gts-e_bwb"/><path class="ecrtbzbnv"/></g>`,
		"fallback": "coolicons:projector-bulk-sharp",
	});
}

export default Component;
