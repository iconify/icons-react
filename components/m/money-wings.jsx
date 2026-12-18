import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sch7a0puy.css';
import '../../css/o/or1aiub4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sch7a0puy"/><path class="or1aiub4z"/></g>`,
		"fallback": "nodo:money-wings",
	});
}

export default Component;
