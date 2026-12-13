import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mubyci2pi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vshu5c8zt.css';
import '../../css/u/upvrx8bxt.css';
import '../../css/a/a6hzp0bxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mubyci2pi secondary"/><g class="dt0cm9dhy primary"><path class="vshu5c8zt"/><path class="upvrx8bxt"/><path class="a6hzp0bxn"/></g>`,
		"fallback": "iconaut:playstation-duo",
	});
}

export default Component;
