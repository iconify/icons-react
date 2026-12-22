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
		"content": `<style>.cawmfjbof {
  fill: currentColor;
  d: path("M2.954 16.131A9.946 9.946 0 0 1 19.032 4.968A9.945 9.945 0 0 1 7.869 21.046l-4.673.935a1 1 0 0 1-1.177-1.177Zm5.361-6.688A4 4 0 0 0 8 11a1 1 0 0 0 2 0a2 2 0 1 1 2 2a1 1 0 0 0 0 2a4 4 0 1 0-3.685-5.557M12.01 16H12a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="cawmfjbof"/>`,
		"fallback": "coolicons:chat-circle-help-fill-round",
	});
}

export default Component;
