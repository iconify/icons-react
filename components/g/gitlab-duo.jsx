import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dn6y07byt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tleg9t2qn.css';
import '../../css/w/w1lipvddg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dn6y07byt secondary"/><g class="dt0cm9dhy primary"><path class="tleg9t2qn"/><path class="w1lipvddg"/></g>`,
		"fallback": "iconaut:gitlab-duo",
	});
}

export default Component;
