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

.n9hny0bjr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 12a5 5 0 1 1 10.001.001A5 5 0 0 1 7 12");
}

.zr9g1gbch {
  d: path("M7 12a12.5 12.5 0 0 1 .579-3.819c.702-2.203 2.096-4.247 4.167-5.359A6.8 6.8 0 0 1 15 2c2.136 0 4.115.822 5.678 2.265a1 1 0 0 1-1.356 1.47C18.127 4.633 16.633 4 15 4a4.8 4.8 0 0 0-2.308.584c-.748.402-1.384.98-1.899 1.651C9.539 7.865 9 9.967 9 12a1 1 0 0 1-2 0m10 0a12.5 12.5 0 0 1-.579 3.819c-.702 2.203-2.096 4.247-4.167 5.359A6.8 6.8 0 0 1 9 22c-2.136 0-4.115-.822-5.678-2.265a1 1 0 0 1 1.356-1.47a6.6 6.6 0 0 0 1.945 1.262A6.1 6.1 0 0 0 9 20c.806.002 1.6-.199 2.308-.584c.748-.402 1.384-.98 1.899-1.651C14.461 16.135 15 14.033 15 12a1 1 0 0 1 2 0m-4.99-1a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="n9hny0bjr"/><path class="zr9g1gbch"/></g>`,
		"fallback": "coolicons:hurricane-bulk-round",
	});
}

export default Component;
