import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_rkxyb0i.css';
import '../../css/o/obu2n0b9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r_rkxyb0i"/><line x1="12" x2="12" y1="13" y2="9.5"/><path class="obu2n0b9q"/></g>`,
		"fallback": "nodo:investment",
	});
}

export default Component;
