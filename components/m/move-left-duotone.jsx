import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/etw0wlxqy.css';
import '../../css/h/h0eizju8b.css';
import '../../css/j/jzv3k28yc.css';
import '../../css/y/yirxaabex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="etw0wlxqy"/><path class="h0eizju8b"/><path class="jzv3k28yc"/><path class="yirxaabex"/></g>`,
		"fallback": "kineticons:move-left-duotone",
	});
}

export default Component;
