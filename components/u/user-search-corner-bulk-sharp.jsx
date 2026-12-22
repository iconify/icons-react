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
		"content": `<style>.ci3sn1tlw {
  d: path("M2 21a7 7 0 0 1 10.018-6.317a1 1 0 0 1-.864 1.804a4.99 4.99 0 0 0-5.69.977A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0m19.321-1.093l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.cuyn6tgcc {
  fill: currentColor;
}

.n7iux16kl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m7.859 15H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .872-3.384a6.9 6.9 0 0 1 2.4-2.541a6.9 6.9 0 0 1 3.334-1.063a6.9 6.9 0 0 1 3.431.68a1 1 0 0 1 .503 1.252a5.8 5.8 0 0 0-.366 2.332a5.8 5.8 0 0 0 .584 2.286A1 1 0 0 1 11.859 22");
}
</style><g class="cuyn6tgcc"><path class="n7iux16kl"/><path class="ci3sn1tlw"/></g>`,
		"fallback": "coolicons:user-search-corner-bulk-sharp",
	});
}

export default Component;
