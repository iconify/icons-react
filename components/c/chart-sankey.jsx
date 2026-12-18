import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qz4r_j1lm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="7.5" y2="19.5"/><line x1="21" x2="21" y1="3.5" y2="8.5"/><line x1="21" x2="21" y1="12.5" y2="20.5"/><path class="qz4r_j1lm"/></g>`,
		"fallback": "nodo:chart-sankey",
	});
}

export default Component;
