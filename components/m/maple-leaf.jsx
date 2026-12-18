import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pznlnqhrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pznlnqhrz"/><line x1="12" x2="12" y1="9" y2="21.25"/></g>`,
		"fallback": "nodo:maple-leaf",
	});
}

export default Component;
