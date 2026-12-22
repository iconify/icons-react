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

.d6pl3rrlv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.051 11.684l2-6C4.539 4.222 5.236 3.001 7 3h10c1.764.001 2.461 1.222 2.949 2.684l2 6A1 1 0 0 1 22 12v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a1 1 0 0 1 .051-.316");
}

.hikk3cb5b {
  d: path("M7 11c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 11.578 15.961 11 17 11h4a1 1 0 0 1 0 2h-4c-.468 0-.98.395-1.293.707C14.992 14.422 14.039 15 13 15h-2c-1.039 0-1.992-.578-2.707-1.293C7.98 13.395 7.468 13 7 13H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="d6pl3rrlv"/><path class="hikk3cb5b"/></g>`,
		"fallback": "coolicons:inbox-bulk",
	});
}

export default Component;
