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

.q1riz4b0j {
  d: path("M4 4v14a1 1 0 0 0 1 1h1v-3a1 1 0 0 1 2 0v3h4v-5a1 1 0 0 1 2 0v5h4v-7a1 1 0 0 1 2 0v7h1a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3V4a1 1 0 0 1 2 0");
}

.v0kl0-b2h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.134 5.452a3 3 0 0 1 3.785-.375l3.271 2.181a1 1 0 0 0 1.262-.124l4.841-4.841a.999.999 0 1 1 1.414 1.414l-4.841 4.841a3 3 0 0 1-3.785.375L9.81 6.742a1 1 0 0 0-1.262.124l-4.841 4.841a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="v0kl0-b2h"/><path class="q1riz4b0j"/></g>`,
		"fallback": "coolicons:chart-combo-bulk",
	});
}

export default Component;
