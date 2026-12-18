import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvosu0b2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qvosu0b2k"/><line x1="5" x2="19" y1="9.5" y2="9.5"/><line x1="8.5" x2="8.5" y1="5.25" y2="6.75"/><line x1="8.5" x2="8.5" y1="12.5" y2="15.5"/></g>`,
		"fallback": "nodo:fridge",
	});
}

export default Component;
