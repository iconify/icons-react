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

.popaz21gp {
  d: path("M1.293 3.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}

.q8rfkm9de {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.923 18.68L6.243 3H10c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v10q0 .345-.077.68m-2.051 2.192A3 3 0 0 1 19 21H5a3 3 0 0 1-3-3V6c0-.797.314-1.558.879-2.121Z");
}
</style><g class="cuyn6tgcc"><path class="q8rfkm9de"/><path class="popaz21gp"/></g>`,
		"fallback": "coolicons:folder-off-bulk",
	});
}

export default Component;
