import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mlnzubcey.css';
import '../../css/k/k7mwl5bqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="4" y2="4"/><line x1="9.5" x2="9.5" y1="4" y2="6"/><path class="mlnzubcey"/><path class="k7mwl5bqu"/></g>`,
		"fallback": "nodo:coat-rack",
	});
}

export default Component;
