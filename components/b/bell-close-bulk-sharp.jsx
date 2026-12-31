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

.hha5-jbvm {
  d: path("M10.707 8.293L12 9.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L13.414 11l1.293 1.293a.999.999 0 1 1-1.414 1.414L12 12.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L10.586 11L9.293 9.707a.999.999 0 1 1 1.414-1.414M14 18v-1a1 1 0 0 1 2 0v1a4 4 0 0 1-8 0v-1a1 1 0 0 1 2 0v1a2 2 0 1 0 4 0");
}

.j0vafnbls {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 18H4a1 1 0 0 1-1-1v-2c0-.39.098-.773.299-1.108c.133-.222.312-.417.494-.599c.065-.066.145-.133.193-.214C4 13.057 4 13.026 4 13v-3a8 8 0 0 1 16 0v3c0 .026 0 .057.014.079c.048.081.128.148.193.214c.182.182.361.377.494.599c.201.335.299.718.299 1.108v2a1 1 0 0 1-1 1h-4a4 4 0 0 1-8 0");
}
</style><g class="cuyn6tgcc"><path class="j0vafnbls"/><path class="hha5-jbvm"/></g>`,
		"fallback": "coolicons:bell-close-bulk-sharp",
	});
}

export default Component;
