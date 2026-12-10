import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.vipf86-lv {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m-.202-.995A5.5 5.5 0 0 0 9.6 17H4.005c-1.54 0-2.501-1.667-1.732-3l2.163-3.745A2.5 2.5 0 0 1 6.6 9.005zm.556 3.141a.5.5 0 0 0-.707.707L15.293 14H12.5a.5.5 0 0 0 0 1h2.793l-1.146 1.146a.5.5 0 1 0 .707.707l2-2a.5.5 0 0 0 0-.707zM7.087 3a1.5 1.5 0 0 1 1.06.44L9.708 5h3.793a2.5 2.5 0 0 1 2.5 2.5V8H14.5v.005H6.6a3.5 3.5 0 0 0-3.03 1.75L2 12.472V5.5A2.5 2.5 0 0 1 4.5 3z");
}
</style><path class="vipf86-lv"/>`,
		"fallback": "fluent:folder-open-arrow-right-20-filled",
	});
}

export default Component;
