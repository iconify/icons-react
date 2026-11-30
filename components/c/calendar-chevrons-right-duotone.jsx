import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ec-vx1b4y.css';
import '../../css/s/s5d3u-bgp.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/d/dqlkk4idd.css';
import '../../css/c/cklrq2b0k.css';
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
		"content": `<g class="dt0cm9dhy"><path class="ec-vx1b4y"/><path class="s5d3u-bgp"/><path class="a8cyhwbdj"/><path class="dqlkk4idd"/><path class="cklrq2b0k"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-chevrons-right-duotone",
	});
}

export default Component;
