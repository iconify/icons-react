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
		"content": `<style>.rai5lmb6s {
  fill: currentColor;
  d: path("M2.954 16.131A9.946 9.946 0 0 1 19.032 4.968A9.945 9.945 0 0 1 7.869 21.046l-4.673.935a1 1 0 0 1-1.177-1.177ZM7 13v3a1 1 0 0 0 1 1h3c.265 0 .52-.105.707-.293L16 12.414a2 2 0 0 0 0-2.828L14.414 8a2 2 0 0 0-2.828 0l-4.293 4.293A1 1 0 0 0 7 13");
}
</style><path class="rai5lmb6s"/>`,
		"fallback": "coolicons:chat-circle-edit-fill-round",
	});
}

export default Component;
