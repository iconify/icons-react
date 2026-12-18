import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmqpqjbeq.css';
import '../../css/h/hrk7ovb4z.css';
import '../../css/c/ct31fo7tm.css';
import '../../css/f/flykocbmg.css';
import '../../css/k/kvrj76ben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xmqpqjbeq"/><rect class="hrk7ovb4z"/><path class="ct31fo7tm"/><rect class="flykocbmg"/><path class="kvrj76ben"/><line x1="3" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:theater-seat",
	});
}

export default Component;
