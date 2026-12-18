import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq46wynae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gq46wynae"/><line x1="15" x2="15" y1="6" y2="7.5"/><line x1="15" x2="15" y1="11.25" y2="12.75"/><line x1="15" x2="15" y1="16.5" y2="18"/></g>`,
		"fallback": "nodo:ticket",
	});
}

export default Component;
