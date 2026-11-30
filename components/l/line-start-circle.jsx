import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/objc66bfc.css';
import '../../css/a/atlg7hbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="objc66bfc"/><path class="atlg7hbhe"/></g>`,
		"fallback": "iconaut:line-start-circle",
	});
}

export default Component;
