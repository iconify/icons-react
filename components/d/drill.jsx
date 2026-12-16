import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yckwxgbfk.css';
import '../../css/c/cdh3bhbks.css';
import '../../css/c/cdct05brh.css';
import '../../css/o/oel--teir.css';
import '../../css/w/wsm9oynpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow yckwxgbfk"/><path class="cdh3bhbks wm-shadow"/><path class="cdct05brh"/><path class="oel--teir"/><path class="wsm9oynpe"/></g>`,
		"fallback": "withicons-brutal:drill",
	});
}

export default Component;
