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

.etxygjk5a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 20v-6a1 1 0 0 1 1-1c.394.001.785-.077 1.149-.229c.365-.151.696-.372.974-.652a1 1 0 0 1 1.001-.25a3 3 0 0 0 2.997-.748l3-3A3 3 0 0 0 15 6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1");
}

.f0ogmyb6h {
  d: path("M8.293 8.293L9.586 7H6v3a1 1 0 0 1-2 0V6a1 1 0 0 1 1-1h4.586L8.293 3.707a.999.999 0 1 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a.999.999 0 1 1-1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="etxygjk5a"/><path class="f0ogmyb6h"/></g>`,
		"fallback": "coolicons:rotate-right-bulk-sharp",
	});
}

export default Component;
