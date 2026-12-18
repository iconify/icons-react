import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gsljs4bjq.css';
import '../../css/l/l5ajex2ph.css';
import '../../css/o/ozul86ofh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gsljs4bjq"/><circle class="l5ajex2ph"/><circle class="ozul86ofh"/></g>`,
		"fallback": "nodo:paint-splatter",
	});
}

export default Component;
