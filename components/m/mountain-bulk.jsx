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

.gzscs-d1b {
  d: path("M8.106 6.553a2.116 2.116 0 0 1 3.788 0l1 2c.02.04.061.065.106.065a.12.12 0 0 0 .106-.065a2.11 2.11 0 0 1 2.495-1.083a2.1 2.1 0 0 1 1.293 1.083l4 8c.181.356.274.75.273 1.149C21.164 18.924 20.265 20 19 20H5c-1.265 0-2.164-1.076-2.167-2.298a2.5 2.5 0 0 1 .273-1.149ZM4.894 17.447a.6.6 0 0 0-.061.251c0 .093.044.302.167.302h14c.123 0 .167-.209.167-.302a.6.6 0 0 0-.061-.251l-4-8A.12.12 0 0 0 15 9.382a.12.12 0 0 0-.106.065a2.11 2.11 0 0 1-2.495 1.083a2.1 2.1 0 0 1-1.293-1.083l-1-2A.12.12 0 0 0 10 7.382a.12.12 0 0 0-.106.065Z");
}

.h0wuz9smo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m6.106 10.553l2-4a2.116 2.116 0 0 1 3.788 0l1 2c.02.04.061.065.106.065a.12.12 0 0 0 .106-.065a2.11 2.11 0 0 1 2.495-1.083a2.1 2.1 0 0 1 1.293 1.083l4 8c.181.356.274.75.273 1.149C21.164 18.924 20.265 20 19 20H5c-1.265 0-2.164-1.076-2.167-2.298a2.5 2.5 0 0 1 .273-1.149Z");
}
</style><g class="cuyn6tgcc"><path class="h0wuz9smo"/><path class="gzscs-d1b"/></g>`,
		"fallback": "coolicons:mountain-bulk",
	});
}

export default Component;
