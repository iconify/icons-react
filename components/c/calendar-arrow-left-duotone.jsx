import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hg-7rsb8k.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/i/io--vwzcc.css';
import '../../css/v/vplaljb_p.css';
import '../../css/d/d_scobift.css';
import '../../css/v/voc_ybbqh.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hg-7rsb8k"/><path class="a8cyhwbdj"/><path class="io--vwzcc"/><path class="vplaljb_p"/><path class="d_scobift"/><path class="voc_ybbqh"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-arrow-left-duotone",
	});
}

export default Component;
