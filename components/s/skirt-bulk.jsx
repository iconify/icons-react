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

.wknetuk3u {
  d: path("M10 7h7a1 1 0 0 1 0 2h-1.913l.91 10.917a1 1 0 0 1-.914 1.08a1 1 0 0 1-1.08-.914L13.08 9h-2.16l-.923 11.083c-.046.55-.53.959-1.08.914a1 1 0 0 1-.914-1.08L8.913 9H7a1 1 0 0 1 0-2Z");
}

.y6xkqscol {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1.838l3.316 9.948A2.442 2.442 0 0 1 19 21H5a2.44 2.44 0 0 1-2.316-3.214L6 7.838Z");
}
</style><g class="cuyn6tgcc"><path class="y6xkqscol"/><path class="wknetuk3u"/></g>`,
		"fallback": "coolicons:skirt-bulk",
	});
}

export default Component;
