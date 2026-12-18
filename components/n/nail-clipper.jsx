import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r48pxtbdx.css';
import '../../css/j/j58h9_egw.css';
import '../../css/f/fiv9-rbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r48pxtbdx"/><line x1="3" x2="7.5" y1="15.25" y2="15.25"/><path class="j58h9_egw"/><circle class="fiv9-rbxa"/></g>`,
		"fallback": "nodo:nail-clipper",
	});
}

export default Component;
