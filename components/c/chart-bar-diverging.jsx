import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_1t9hbsm.css';
import '../../css/a/asr2s27ji.css';
import '../../css/t/tpqxt6bzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="21"/><rect class="l_1t9hbsm"/><rect class="asr2s27ji"/><rect class="tpqxt6bzi"/></g>`,
		"fallback": "nodo:chart-bar-diverging",
	});
}

export default Component;
