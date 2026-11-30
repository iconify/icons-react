import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/llszo2tny.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yoqei553j.css';
import '../../css/x/xad6mo6lm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="llszo2tny secondary"/><g class="dt0cm9dhy primary"><path class="yoqei553j"/><path class="xad6mo6lm"/></g>`,
		"fallback": "iconaut:list-pen-duo",
	});
}

export default Component;
