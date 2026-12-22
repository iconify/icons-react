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

.fhwcwtboq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.875 12.875l-3 3a3.01 3.01 0 0 0-.723 3.086a1 1 0 0 1-.277 1.062a20 20 0 0 1-2.319 1.808a1 1 0 0 1-1.111.001a20 20 0 0 1-2.482-1.956C4.192 17.322 2.001 13.878 2 10a7.98 7.98 0 0 1 2.343-5.657A7.98 7.98 0 0 1 10 2a7.99 7.99 0 0 1 7.371 4.886c.668 1.58.764 3.226.475 4.898a1 1 0 0 1-.45.675a3 3 0 0 0-.521.416");
}

.iwwlulbsp {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m10.707 6.707L18.414 17H20a1.002 1.002 0 0 1 .707 1.707l-3 3a.999.999 0 1 1-1.414-1.414L17.586 19H16a1.002 1.002 0 0 1-.707-1.707l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><g class="cuyn6tgcc"><path class="fhwcwtboq"/><path class="iwwlulbsp"/></g>`,
		"fallback": "coolicons:map-pin-zap-corner-bulk-round",
	});
}

export default Component;
