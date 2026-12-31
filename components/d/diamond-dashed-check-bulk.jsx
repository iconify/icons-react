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
		"content": `<style>.b0-fg4guv {
  d: path("M10.293 2.293a2.414 2.414 0 0 1 3.414 0l.5.5a.999.999 0 1 1-1.414 1.414l-.5-.5a.414.414 0 0 0-.586 0l-.5.5a.999.999 0 1 1-1.414-1.414ZM6.929 5.656a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415L7.071 8.344c-.391.39-1.024.39-1.415 0a1 1 0 0 1 0-1.415Zm11.415 1.273c.39.391.39 1.024 0 1.415c-.391.39-1.024.39-1.415 0l-1.273-1.273a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0Zm3.363 3.364a2.414 2.414 0 0 1 0 3.414l-.5.5a.999.999 0 1 1-1.414-1.414l.5-.5a.414.414 0 0 0 0-.586l-.5-.5a1 1 0 1 1 1.414-1.414ZM2.293 13.707a2.414 2.414 0 0 1 0-3.414l.5-.5a.999.999 0 1 1 1.414 1.414l-.5.5a.414.414 0 0 0 0 .586l.5.5a.999.999 0 1 1-1.414 1.414Zm3.363 3.364a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0l1.273 1.273c.39.391.39 1.024 0 1.415c-.391.39-1.024.39-1.415 0Zm11.415 1.273c-.391.39-1.024.39-1.415 0a1 1 0 0 1 0-1.415l1.273-1.273a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415Zm-3.364 3.363a2.414 2.414 0 0 1-3.414 0l-.5-.5a1 1 0 1 1 1.414-1.414l.5.5a.414.414 0 0 0 .586 0l.5-.5a.999.999 0 1 1 1.414 1.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.trperqbaz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m11 12.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="trperqbaz"/><path class="b0-fg4guv"/></g>`,
		"fallback": "coolicons:diamond-dashed-check-bulk",
	});
}

export default Component;
