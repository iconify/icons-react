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

.hvueh9bda {
  d: path("m14.793 3.543l1.25-1.25a.999.999 0 1 1 1.414 1.414l-.543.543l1.793 1.793a1 1 0 0 1-1.363 1.462a.999.999 0 0 1-1.462 1.363l-1.793-1.793l-4.132 4.132a.999.999 0 1 1-1.414-1.414Zm3.406 11.859a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598m-2.209 6.742A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><g class="cuyn6tgcc"><path class="atb2icbyp"/><path class="hvueh9bda"/></g>`,
		"fallback": "coolicons:key-sync-corner-bulk-round",
	});
}

export default Component;
