import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gpuh-gz7n.css';
import '../../css/m/mgyr7zbsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gpuh-gz7n"/><circle class="mgyr7zbsk"/><line x1="3" x2="21" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:chart-sparkline",
	});
}

export default Component;
