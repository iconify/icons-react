import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b-j8ykbbm.css';
import '../../css/o/ophcb1bem.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/m/mpkq3-3tw.css';
import '../../css/n/nnvm8ce5d.css';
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
		"content": `<g class="dt0cm9dhy"><path class="b-j8ykbbm"/><path class="ophcb1bem"/><path class="a8cyhwbdj"/><path class="mpkq3-3tw"/><path class="nnvm8ce5d"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-arrow-up-duotone",
	});
}

export default Component;
