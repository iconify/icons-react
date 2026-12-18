import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/w/wig7fib2b.css';
import '../../css/h/hglvb0bye.css';
import '../../css/h/hrdij_gao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7.5" x2="10.5" y1="8" y2="8"/><path class="wig7fib2b"/><circle class="hglvb0bye"/><circle class="hrdij_gao"/><line x1="9.5" x2="14.5" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:skeptical",
	});
}

export default Component;
