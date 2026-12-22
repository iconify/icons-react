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

.hpygtjb1z {
  d: path("m6.293 9.293l2.773-2.774a3 3 0 0 1 3.922-.278l1.224.918a1 1 0 0 0 1.307-.093l4.774-4.773a.999.999 0 1 1 1.414 1.414l-4.773 4.774a3 3 0 0 1-3.922.278l-1.224-.918a1 1 0 0 0-1.307.093l-2.774 2.773a.999.999 0 1 1-1.414-1.414M4 4v14a1 1 0 0 0 1 1h16a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3V4a1 1 0 0 1 2 0");
}

.ns6926b-d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.411 12.942a3 3 0 0 1 3.142-.284l1.724.863c.356.177.782.128 1.088-.127l4.995-4.162a1 1 0 1 1 1.28 1.536l-4.995 4.163a3 3 0 0 1-3.262.378l-1.725-.862a1 1 0 0 0-1.047.095L7.6 16.8a1 1 0 0 1-1.2-1.6Z");
}
</style><g class="cuyn6tgcc"><path class="ns6926b-d"/><path class="hpygtjb1z"/></g>`,
		"fallback": "coolicons:chart-line-multi-bulk",
	});
}

export default Component;
