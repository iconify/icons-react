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

.f2ux2jf1x {
  d: path("M8 11c.265 0 .52.105.707.293L10.414 13h3.172l1.707-1.707A1 1 0 0 1 16 11h5a1 1 0 0 1 0 2h-4.586l-1.707 1.707A1 1 0 0 1 14 15h-4a1 1 0 0 1-.707-.293L7.586 13H3a1 1 0 0 1 0-2Z");
}

.gn_ttxbuk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.064 11.649l3-8A1 1 0 0 1 6 3h12a1 1 0 0 1 .936.649l3 8A1 1 0 0 1 22 12v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-8a1 1 0 0 1 .064-.351");
}
</style><g class="cuyn6tgcc"><path class="gn_ttxbuk"/><path class="f2ux2jf1x"/></g>`,
		"fallback": "coolicons:inbox-bulk-sharp",
	});
}

export default Component;
