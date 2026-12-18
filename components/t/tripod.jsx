import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltqreebsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ltqreebsv"/><line x1="12" x2="12" y1="9" y2="12"/><line x1="12" x2="5.5" y1="12" y2="21"/><line x1="12" x2="18.5" y1="12" y2="21"/><line x1="12" x2="12" y1="12" y2="21"/></g>`,
		"fallback": "nodo:tripod",
	});
}

export default Component;
