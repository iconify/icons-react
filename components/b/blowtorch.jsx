import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lovolfbtp.css';
import '../../css/f/f_vxhe72t.css';
import '../../css/q/q4jd1t3uj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lovolfbtp"/><path class="f_vxhe72t"/><line x1="9.75" x2="13" y1="10.25" y2="10.25"/><path class="q4jd1t3uj"/></g>`,
		"fallback": "nodo:blowtorch",
	});
}

export default Component;
