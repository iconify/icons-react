import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/f/fujiujb7l.css';
import '../../css/a/al1x1zbxh.css';
import '../../css/x/xxn905bfy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/t/twyusub9y.css';
import '../../css/v/vofol0ytt.css';
import '../../css/k/kyzykiukp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="fujiujb7l"/><path class="al1x1zbxh"/><path class="xxn905bfy"/><path class="vajax-0mf"/><path class="twyusub9y"/><path class="vofol0ytt"/><path class="kyzykiukp"/></g>`,
		"fallback": "kineticons:chart-bar-duotone",
	});
}

export default Component;
