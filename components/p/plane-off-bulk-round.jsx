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

.o83kajb4l {
  d: path("M22.707 20.293a.999.999 0 1 1-1.414 1.414l-19-19a.999.999 0 1 1 1.414-1.414Z");
}

.om1ch2gad {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.121 10.879l-3.707-3.707l2.879-2.879c.77-.771 1.784-1.678 2.886-1.899c.99-.197 1.836.207 2.528.899c1.951 1.952.536 3.878-1 5.414l-2.879 2.879ZM6.293 5.293l12.414 12.414a3 3 0 0 1-.801 2.801l-.199.199a2.157 2.157 0 0 1-3.324-.329l-2.66-3.991L10 17.535v1.758c.001.355-.069.708-.206 1.036a2.7 2.7 0 0 1-.587.878a1.577 1.577 0 0 1-2.431-.241l-1.497-2.245l-2.245-1.497a1.577 1.577 0 0 1-.241-2.431c.251-.252.549-.451.878-.587A2.7 2.7 0 0 1 4.707 14h1.758l1.148-1.723l-3.991-2.66a2.163 2.163 0 0 1-.329-3.324l.199-.199a3 3 0 0 1 2.801-.801");
}
</style><g class="cuyn6tgcc"><path class="om1ch2gad"/><path class="o83kajb4l"/></g>`,
		"fallback": "coolicons:plane-off-bulk-round",
	});
}

export default Component;
