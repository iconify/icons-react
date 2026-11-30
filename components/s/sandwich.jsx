import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hu3xbwbkf.css';
import '../../css/w/wz2-4vcrr.css';
import '../../css/l/lfwv-mbyl.css';
import '../../css/c/c-6da68kw.css';
import '../../css/i/iu56evbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hu3xbwbkf"/><path class="wz2-4vcrr"/><path class="lfwv-mbyl"/><path class="c-6da68kw"/><path class="iu56evbjw"/></g>`,
		"fallback": "kineticons:sandwich",
	});
}

export default Component;
