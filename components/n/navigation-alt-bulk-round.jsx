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

.gv-i7sbzz {
  d: path("M17.888 17.502a2.387 2.387 0 0 1-3.335 2.892l-1.211-.605a3 3 0 0 0-2.684 0l-1.211.605a2.387 2.387 0 0 1-3.335-2.892L9.786 6.479a2.335 2.335 0 0 1 4.428-.001ZM12.316 7.111A.316.316 0 0 0 12 6.883a.316.316 0 0 0-.316.228L8.009 18.134a.388.388 0 0 0 .544.472L9.764 18a5 5 0 0 1 4.472 0l1.211.606a.388.388 0 0 0 .544-.472Z");
}

.ht0u73blv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.949 11.684l1.939 5.818a2.387 2.387 0 0 1-3.335 2.892l-1.211-.605a3 3 0 0 0-2.684 0l-1.211.605a2.387 2.387 0 0 1-3.335-2.892L9.786 6.479a2.335 2.335 0 0 1 4.428-.001Z");
}
</style><g class="cuyn6tgcc"><path class="ht0u73blv"/><path class="gv-i7sbzz"/></g>`,
		"fallback": "coolicons:navigation-alt-bulk-round",
	});
}

export default Component;
