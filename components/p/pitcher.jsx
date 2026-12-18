import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy0dhpela.css';
import '../../css/y/yqp-c9b1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fy0dhpela"/><path class="yqp-c9b1h"/><line x1="6.04" x2="17.96" y1="12.5" y2="12.5"/></g>`,
		"fallback": "nodo:pitcher",
	});
}

export default Component;
