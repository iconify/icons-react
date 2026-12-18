import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/so81upbwn.css';
import '../../css/a/a_bl19bhu.css';
import '../../css/j/jdk66yion.css';
import '../../css/h/hq_ob8mwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="so81upbwn"/><line x1="12" x2="12" y1="7.5" y2="9"/><path class="a_bl19bhu"/><rect class="jdk66yion"/><rect class="hq_ob8mwe"/></g>`,
		"fallback": "nodo:algorithm",
	});
}

export default Component;
