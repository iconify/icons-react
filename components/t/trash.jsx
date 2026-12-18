import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g1dsa1-ut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="6.5" y2="6.5"/><path class="g1dsa1-ut"/><line x1="10" x2="10" y1="11" y2="16.5"/><line x1="14" x2="14" y1="11" y2="16.5"/></g>`,
		"fallback": "nodo:trash",
	});
}

export default Component;
