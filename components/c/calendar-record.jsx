import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ysn0h5qlw.css';
import '../../css/w/wihelwely.css';
import '../../css/l/l_7jtiuty.css';
import '../../css/o/ohbz16bjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ysn0h5qlw"/><path class="wihelwely"/><path class="l_7jtiuty"/><path class="ohbz16bjq"/></g>`,
		"fallback": "iconaut:calendar-record",
	});
}

export default Component;
