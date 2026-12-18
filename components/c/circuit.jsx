import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzudmm2wh.css';
import '../../css/n/nfh7_qb-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jzudmm2wh"/><circle class="nfh7_qb-x"/><line x1="10.25" x2="10.25" y1="3.75" y2="8.25"/><line x1="13.75" x2="13.75" y1="4.5" y2="7.5"/></g>`,
		"fallback": "nodo:circuit",
	});
}

export default Component;
