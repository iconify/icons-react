import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/i/ipwppcbga.css';
import '../../css/y/yqetzumvo.css';
import '../../css/o/owclotsdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="ipwppcbga"/><path class="yqetzumvo"/><path class="owclotsdh"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:pinwheel-duotone",
	});
}

export default Component;
