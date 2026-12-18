import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/f/f9kohpbdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><line x1="6" x2="20" y1="17" y2="5"/><line x1="6" x2="20" y1="13" y2="9"/><circle class="f9kohpbdb"/></g>`,
		"fallback": "nodo:chart-break-even",
	});
}

export default Component;
