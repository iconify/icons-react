import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cj4tkm-2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cj4tkm-2y"/><line x1="6.5" x2="6.5" y1="8" y2="13"/><line x1="17.5" x2="17.5" y1="8" y2="13"/><line x1="4" x2="20" y1="13" y2="13"/><line x1="7.5" x2="16.5" y1="13" y2="20.5"/><line x1="16.5" x2="7.5" y1="13" y2="20.5"/></g>`,
		"fallback": "nodo:director-chair",
	});
}

export default Component;
