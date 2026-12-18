import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o583htbnd.css';
import '../../css/z/zr8ze3fet.css';
import '../../css/x/x1455jvuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o583htbnd"/><line x1="12" x2="12" y1="18.5" y2="21.25"/><path class="zr8ze3fet"/><path class="x1455jvuw"/></g>`,
		"fallback": "nodo:radish",
	});
}

export default Component;
