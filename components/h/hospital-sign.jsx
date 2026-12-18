import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvbcx7boi.css';
import '../../css/p/pyut6abqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nvbcx7boi"/><path class="pyut6abqv"/><line x1="12" x2="12" y1="16" y2="21"/><line x1="9" x2="15" y1="21" y2="21"/></g>`,
		"fallback": "nodo:hospital-sign",
	});
}

export default Component;
