import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/e/epxa77b9s.css';
import '../../css/f/ff27yerxn.css';
import '../../css/x/xxn905bfy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/d/d-kd4zb6l.css';
import '../../css/x/xv_qfablc.css';
import '../../css/k/kyzykiukp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="epxa77b9s"/><path class="ff27yerxn"/><path class="xxn905bfy"/><path class="vajax-0mf"/><path class="d-kd4zb6l"/><path class="xv_qfablc"/><path class="kyzykiukp"/></g>`,
		"fallback": "kineticons:chart-bar-increasing-duotone",
	});
}

export default Component;
