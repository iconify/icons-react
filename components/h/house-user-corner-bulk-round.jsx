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

.dewy5e9yf {
  d: path("M14.236 12.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414m-2.902 4.979c1.425-2.245 5.793-2.245 7.218 0c.25.394.391.846.391 1.314a1 1 0 0 1-2 0a.46.46 0 0 0-.08-.243c-.21-.331-.661-.535-1.024-.637A3.3 3.3 0 0 0 17 20a3.3 3.3 0 0 0-.896.12c-.363.102-.814.306-1.024.637A.46.46 0 0 0 15 21a1 1 0 0 1-2 0c0-.468.141-.92.391-1.314");
}

.o9cjmnb-r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.029 13.404l-.959 6.772l-.005.033A4.6 4.6 0 0 0 11 21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l3.129 2.737a1.001 1.001 0 0 1-.787 1.745a5 5 0 0 0-5.604 4.352Z");
}
</style><g class="cuyn6tgcc"><path class="o9cjmnb-r"/><path class="dewy5e9yf"/></g>`,
		"fallback": "coolicons:house-user-corner-bulk-round",
	});
}

export default Component;
