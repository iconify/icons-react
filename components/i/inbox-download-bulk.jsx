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

.yizhfzbfd {
  d: path("m11.292 11.707l-2.999-3a.999.999 0 1 1 1.414-1.414L11 8.586V3a1 1 0 0 1 2 0v5.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0Zm10.656.976l.001.001A1 1 0 0 1 22 13v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a1 1 0 0 1 .051-.316l2-6a1.001 1.001 0 0 1 1.898.632L4.387 12H7c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 12.578 15.961 12 17 12h2.613l-1.562-4.684A.999.999 0 0 1 19.2 6.02c.35.072.636.325.749.664ZM20 14h-3c-.468 0-.98.395-1.293.707C14.992 15.422 14.039 16 13 16h-2c-1.039 0-1.992-.578-2.707-1.293C7.98 14.395 7.468 14 7 14H4v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1Z");
}

.zqus8m3xp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 12c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 12.578 15.961 12 17 12h4a1 1 0 0 1 1 1v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="zqus8m3xp"/><path class="yizhfzbfd"/></g>`,
		"fallback": "coolicons:inbox-download-bulk",
	});
}

export default Component;
