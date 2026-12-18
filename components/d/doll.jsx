import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcjlwt-zw.css';
import '../../css/l/l53hzacnr.css';
import '../../css/t/teo73my1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hcjlwt-zw"/><circle class="l53hzacnr"/><path class="teo73my1q"/></g>`,
		"fallback": "nodo:doll",
	});
}

export default Component;
