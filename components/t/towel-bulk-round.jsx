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
		"content": `<style>.c_34mnb7l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v11a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.gdn3evbij {
  d: path("M4 7a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0v1h16V3a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V6H4Zm3 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m0 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="c_34mnb7l"/><path class="gdn3evbij"/></g>`,
		"fallback": "coolicons:towel-bulk-round",
	});
}

export default Component;
