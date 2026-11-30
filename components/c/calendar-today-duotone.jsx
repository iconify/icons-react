import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/s/sjgstzbof.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="sjgstzbof"/><path class="a8cyhwbdj"/><path class="j835zw5-z"/><path class="q7kpryb3v"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:calendar-today-duotone",
	});
}

export default Component;
