import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ujtdavhek.css';
import '../../css/s/s5eb9p0ha.css';
import '../../css/r/r4kvuacrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ujtdavhek"/><path class="s5eb9p0ha"/><path class="r4kvuacrx"/><path class="s5eb9p0ha"/></g>`,
		"fallback": "kineticons:message-unread-duotone",
	});
}

export default Component;
