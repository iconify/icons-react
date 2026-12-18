import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h4un34nro.css';
import '../../css/g/g5z8frqlh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="h4un34nro"/><line x1="5.5" x2="5.5" y1="13" y2="20"/><line x1="18.5" x2="18.5" y1="13" y2="20"/><line x1="5.5" x2="18.5" y1="16.5" y2="16.5"/><path class="g5z8frqlh"/></g>`,
		"fallback": "nodo:coffee-table",
	});
}

export default Component;
