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

.do87tsdxo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7C2 6.7348 2.1054 6.4804 2.2929 6.2929L7.2929 1.2929C7.4804 1.1054 7.7348 1 8 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L3 23C2.4477 23 2 22.5523 2 22L2 7Z");
}

.s-hwrsbjx {
  d: path("M8 6.25L8 12L10 12L10 6.25ZM12 6.25L12 12L14 12L14 6.25ZM16 6.25L16 12L18 12L18 6.25Z");
}
</style><g class="cuyn6tgcc"><path class="do87tsdxo"/><path class="s-hwrsbjx"/></g>`,
		"fallback": "keyline-icons:sd-card-sharp-duotone",
	});
}

export default Component;
