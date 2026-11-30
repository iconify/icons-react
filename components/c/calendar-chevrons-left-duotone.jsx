import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/ve7iz60-j.css';
import '../../css/b/ba07pfbtp.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/i/io--vwzcc.css';
import '../../css/o/ojjffdo-q.css';
import '../../css/q/q15j7dbnk.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ve7iz60-j"/><path class="ba07pfbtp"/><path class="a8cyhwbdj"/><path class="io--vwzcc"/><path class="ojjffdo-q"/><path class="q15j7dbnk"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-chevrons-left-duotone",
	});
}

export default Component;
