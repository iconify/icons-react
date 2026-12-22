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

.dnasocy6q {
  d: path("m17.293 21.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}

.pkq90zb2g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 5v9.336c0 .265-.105.52-.293.707l-.832.832a3.006 3.006 0 0 0-.091 4.155a1 1 0 0 1-.215 1.527A2.94 2.94 0 0 1 11 22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3");
}
</style><g class="cuyn6tgcc"><path class="pkq90zb2g"/><path class="dnasocy6q"/></g>`,
		"fallback": "coolicons:mobile-download-corner-bulk",
	});
}

export default Component;
