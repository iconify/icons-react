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

.k9ml4wu6g {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm-9 8.197l1.168-1.752a1 1 0 0 1 1.664 1.11L6 18.303V21a1 1 0 0 1-2 0v-2.697l-1.832-2.748a1 1 0 0 1 1.664-1.11Zm5.832-1.752L12 16.197l1.168-1.752A1 1 0 0 1 15 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L11 18.303V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.832-.555M18 20h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Z");
}

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="k9ml4wu6g"/></g>`,
		"fallback": "coolicons:file-yml-bulk-sharp",
	});
}

export default Component;
