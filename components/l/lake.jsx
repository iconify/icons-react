import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ipqlytobl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="21.25" y1="12.5" y2="12.5"/><path class="ipqlytobl"/><line x1="8.5" x2="15.5" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:lake",
	});
}

export default Component;
