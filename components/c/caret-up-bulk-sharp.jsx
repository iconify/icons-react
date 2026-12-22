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

.lg87i34kc {
  d: path("M11.293 9.293a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 15H8a1.002 1.002 0 0 1-.707-1.707ZM10.414 13h3.172L12 11.414Z");
}

.nzd89ly9o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.293 13.293l4-4a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 15H8a1.002 1.002 0 0 1-.707-1.707");
}
</style><g class="cuyn6tgcc"><path class="nzd89ly9o"/><path class="lg87i34kc"/></g>`,
		"fallback": "coolicons:caret-up-bulk-sharp",
	});
}

export default Component;
