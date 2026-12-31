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

.lj6gfl-ah {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1.838l2.684 8.051A3.884 3.884 0 0 1 17 21H7a3.883 3.883 0 0 1-3.684-5.111L6 7.838Z");
}

.wknetuk3u {
  d: path("M10 7h7a1 1 0 0 1 0 2h-1.913l.91 10.917a1 1 0 0 1-.914 1.08a1 1 0 0 1-1.08-.914L13.08 9h-2.16l-.923 11.083c-.046.55-.53.959-1.08.914a1 1 0 0 1-.914-1.08L8.913 9H7a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="lj6gfl-ah"/><path class="wknetuk3u"/></g>`,
		"fallback": "coolicons:skirt-bulk-round",
	});
}

export default Component;
