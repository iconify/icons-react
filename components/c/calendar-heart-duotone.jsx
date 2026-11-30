import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wtf7lra_z.css';
import '../../css/x/x5_vpubzx.css';
import '../../css/e/ev0xw_b-v.css';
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
		"content": `<g class="dt0cm9dhy"><path class="wtf7lra_z"/><path class="x5_vpubzx"/><path class="ev0xw_b-v"/><path class="x5_vpubzx"/><path class="a8cyhwbdj"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-heart-duotone",
	});
}

export default Component;
