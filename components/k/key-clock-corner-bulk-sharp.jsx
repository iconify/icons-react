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
		"content": `<style>.atb2icbyp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.957 9.793a4.535 4.535 0 1 1-6.415 6.414a4.535 4.535 0 1 1 6.415-6.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.r6ojvwb0z {
  d: path("m14.793 3.543l1.25-1.25a.999.999 0 1 1 1.414 1.414l-.543.543l1.793 1.793a1 1 0 0 1-1.363 1.462a.999.999 0 0 1-1.462 1.363l-1.793-1.793l-4.132 4.132a.999.999 0 1 1-1.414-1.414Zm-1.4 12.51a5.001 5.001 0 1 1 9.213 3.896a5.001 5.001 0 0 1-9.213-3.896m1.842 3.114a3.002 3.002 0 0 0 5.529-2.334a3.001 3.001 0 0 0-5.529 2.334M19 17a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="atb2icbyp"/><path class="r6ojvwb0z"/></g>`,
		"fallback": "coolicons:key-clock-corner-bulk-sharp",
	});
}

export default Component;
