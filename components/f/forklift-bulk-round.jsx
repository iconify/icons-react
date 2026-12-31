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

.tb57_rbdg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 10V6a3 3 0 0 1 3-3h.839a3 3 0 0 1 2.605 1.512l3.424 5.992A1 1 0 0 1 15 11v7a3 3 0 0 1-5.829 1H7.829A3.001 3.001 0 0 1 2 18v-5a3 3 0 0 1 3-3m2 0h5.277L9.708 5.504l-.001-.002l-.001-.002l-.002-.002A1 1 0 0 0 8.839 5H8a1 1 0 0 0-1 1Zm-2.772 8.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m7 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}

.zqts6rg0a {
  d: path("M19 18a1 1 0 0 0 1 1h1a1 1 0 0 1 0 2h-1a3 3 0 0 1-3-3v-6h-3a1 1 0 0 1 0-2h3V4a1 1 0 0 1 2 0ZM2 18a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-5 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="tb57_rbdg"/><path class="zqts6rg0a"/></g>`,
		"fallback": "coolicons:forklift-bulk-round",
	});
}

export default Component;
