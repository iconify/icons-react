import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyru-qb_q.css';
import '../../css/w/w-8gjwb8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jyru-qb_q"/><line x1="9" x2="15" y1="9.5" y2="9.5"/><path class="w-8gjwb8u"/></g>`,
		"fallback": "nodo:jackhammer",
	});
}

export default Component;
