import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/z/zq57zebnr.css';
import '../../css/h/hv18gi-lj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dmzu3ubtm"/><path class="zq57zebnr"/><path class="hv18gi-lj"/></g>`,
		"fallback": "nodo:wifi",
	});
}

export default Component;
