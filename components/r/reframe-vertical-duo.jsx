import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8l923lnx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w_jxjdbeb.css';
import '../../css/t/t5tbo7ber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8l923lnx secondary"/><g class="dt0cm9dhy primary"><path class="w_jxjdbeb"/><path class="t5tbo7ber"/></g>`,
		"fallback": "iconaut:reframe-vertical-duo",
	});
}

export default Component;
