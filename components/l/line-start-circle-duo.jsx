import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k6eooaceg.css';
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
		"content": `<path class="k6eooaceg secondary"/><g class="dt0cm9dhy primary"><path class="objc66bfc"/><path class="atlg7hbhe"/></g>`,
		"fallback": "iconaut:line-start-circle-duo",
	});
}

export default Component;
