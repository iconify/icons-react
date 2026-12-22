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

.fj1y089-j {
  d: path("M3.708 8.496c1.934-4.578 7.216-6.721 11.795-4.786a9 9 0 0 1 4.787 11.793A9 9 0 0 1 8.497 20.29c-4.578-1.934-6.724-7.215-4.789-11.794m1.842 6.228a7 7 0 0 0 9.174 3.724a7 7 0 0 0 3.724-9.172a7 7 0 0 0-9.172-3.724a7 7 0 0 0-3.726 9.172");
}

.o30eq7b0n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 12a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9a9 9 0 0 1-9-9");
}
</style><g class="cuyn6tgcc"><path class="o30eq7b0n"/><path class="fj1y089-j"/></g>`,
		"fallback": "coolicons:radio-bulk-round",
	});
}

export default Component;
