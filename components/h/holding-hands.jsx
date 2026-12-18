import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/unt8_q5bx.css';
import '../../css/h/hdqvelbsp.css';
import '../../css/f/f7i5tebka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="unt8_q5bx"/><circle class="hdqvelbsp"/><path class="f7i5tebka"/></g>`,
		"fallback": "nodo:holding-hands",
	});
}

export default Component;
