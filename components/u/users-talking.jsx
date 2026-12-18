import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y19oicbue.css';
import '../../css/s/sjoqvebgh.css';
import '../../css/n/nt-kwb1sd.css';
import '../../css/a/a7iy1sbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y19oicbue"/><path class="sjoqvebgh"/><circle class="nt-kwb1sd"/><path class="a7iy1sbxj"/></g>`,
		"fallback": "nodo:users-talking",
	});
}

export default Component;
