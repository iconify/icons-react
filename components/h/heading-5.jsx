import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/f/f__nic5ty.css';
import '../../css/a/a31dx3uww.css';
import '../../css/o/o8_7nlbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w6105m-jv"/><path class="slv365_-o"/><path class="f__nic5ty"/><path class="a31dx3uww"/><path class="o8_7nlbjv"/></g>`,
		"fallback": "kineticons:heading-5",
	});
}

export default Component;
