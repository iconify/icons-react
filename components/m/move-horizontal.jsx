import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yisit52_x.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/s/sxdqr3bbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yisit52_x"/><path class="x26a8iq1c"/><path class="sxdqr3bbx"/></g>`,
		"fallback": "kineticons:move-horizontal",
	});
}

export default Component;
