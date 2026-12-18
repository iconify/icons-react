import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/niguz0whj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="8.5" y2="20.5"/><path class="niguz0whj"/><line x1="5" x2="19" y1="4" y2="4"/></g>`,
		"fallback": "nodo:arrow-down-from-line",
	});
}

export default Component;
