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

.ft8-3syth {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 9c0 1.872 1.263 3.731 3.172 4.064a1 1 0 0 1 .828.985V17a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h2c.22 0 .454-.003.665.071a1 1 0 0 1 .61 1.276A5 5 0 0 0 10 5Z");
}

.gy2r4pbsp {
  d: path("m15.707 9.707l-1 1c-.31.311-.752.456-1.186.382C12.572 10.928 12 9.898 12 9V5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2c-.468 0-.98.395-1.293.707");
}
</style><g class="cuyn6tgcc"><path class="ft8-3syth"/><path class="gy2r4pbsp"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-bulk-round",
	});
}

export default Component;
