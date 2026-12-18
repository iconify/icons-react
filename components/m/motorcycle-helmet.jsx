import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asmvu3amk.css';
import '../../css/h/h50ki8bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asmvu3amk"/><path class="h50ki8bra"/><line x1="3.5" x2="9" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:motorcycle-helmet",
	});
}

export default Component;
