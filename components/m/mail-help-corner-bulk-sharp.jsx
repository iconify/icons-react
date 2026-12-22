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

.hrf436b5s {
  d: path("M3.707 4.293L9.414 10h5.172l1.824-1.824l.001-.001l3.882-3.882a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414m11.529 10.539A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.s1ux59tsz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.886 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v5.797a1 1 0 0 1-1.499.867A4.95 4.95 0 0 0 18.227 11h-.454A5 5 0 0 0 13 15.943c-.012.4.059.798.208 1.169l.607 1.517A1 1 0 0 1 12.886 20");
}
</style><g class="cuyn6tgcc"><path class="s1ux59tsz"/><path class="hrf436b5s"/></g>`,
		"fallback": "coolicons:mail-help-corner-bulk-sharp",
	});
}

export default Component;
