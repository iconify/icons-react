import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lsyu_dbev.css';
import '../../css/w/wbjktub-u.css';
import '../../css/v/vzgjllc6q.css';
import '../../css/y/ydsis899y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lsyu_dbev"/><path class="wbjktub-u"/><path class="vzgjllc6q"/><path class="ydsis899y"/></g>`,
		"fallback": "iconaut:outlet-type-d",
	});
}

export default Component;
