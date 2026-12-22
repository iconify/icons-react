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
		"content": `<style>.wu3t2r3yg {
  fill: currentColor;
  d: path("m17.399 21.985l-6.692-6.692a5.24 5.24 0 0 0-7.414 0L2 16.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-4.601 4.985M11 11a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L18 8.414a2 2 0 0 0 0-2.828L17.414 5a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 11 9Zm-7.809 7.224l1.516-1.517a3.243 3.243 0 0 1 4.586 0L14.586 22H7a4.99 4.99 0 0 1-4.584-3.001Z");
}
</style><path class="wu3t2r3yg"/>`,
		"fallback": "coolicons:image-edit-fill-round",
	});
}

export default Component;
