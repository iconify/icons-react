import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qej6uip7e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjjclqeyt.css';
import '../../css/t/tvnbg8bcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qej6uip7e secondary"/><g class="dt0cm9dhy primary"><path class="gjjclqeyt"/><path class="tvnbg8bcc"/></g>`,
		"fallback": "iconaut:tide-falling-duo",
	});
}

export default Component;
