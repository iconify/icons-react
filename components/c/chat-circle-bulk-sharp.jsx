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
		"content": `<style>.aec7lkj0a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673A9.946 9.946 0 0 1 19.032 4.968A9.945 9.945 0 0 1 7.869 21.046Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.qxs75s8bm {
  d: path("M2.954 16.131A9.946 9.946 0 0 1 19.032 4.968A9.945 9.945 0 0 1 7.869 21.046l-4.673.935a1 1 0 0 1-1.177-1.177Zm2.027.065l-.706 3.529l3.529-.706a1 1 0 0 1 .643.087A7.946 7.946 0 1 0 13.223 4.15a7.946 7.946 0 0 0-8.329 11.403a1 1 0 0 1 .087.643");
}
</style><g class="cuyn6tgcc"><path class="aec7lkj0a"/><path class="qxs75s8bm"/></g>`,
		"fallback": "coolicons:chat-circle-bulk-sharp",
	});
}

export default Component;
