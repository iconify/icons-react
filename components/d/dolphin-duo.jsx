import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yf4f1cb3k.css';
import '../../css/v/vk9m4nu9t.css';
import '../../css/k/kw4eav0gg.css';
import '../../css/p/p2wyskyny.css';
import '../../css/j/jtzmd7cte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yf4f1cb3k"/><path class="vk9m4nu9t wm-a"/><path class="kw4eav0gg wm-a"/><path class="p2wyskyny"/><path class="jtzmd7cte wm-a"/></g>`,
		"fallback": "withicons:dolphin-duo",
	});
}

export default Component;
