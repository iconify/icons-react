import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zoxw3obja.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/d/dqns4glsy.css';
import '../../css/j/jmqie7-su.css';
import '../../css/m/m_h9-79ot.css';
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
		"content": `<g class="dt0cm9dhy"><path class="zoxw3obja"/><path class="a8cyhwbdj"/><path class="dqns4glsy"/><path class="jmqie7-su"/><path class="m_h9-79ot"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-x-2-duotone",
	});
}

export default Component;
