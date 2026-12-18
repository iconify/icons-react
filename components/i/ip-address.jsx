import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d0f4gmpdb.css';
import '../../css/r/rdsyn-e6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d0f4gmpdb"/><line x1="9.25" x2="9.25" y1="7" y2="13"/><path class="rdsyn-e6m"/></g>`,
		"fallback": "nodo:ip-address",
	});
}

export default Component;
