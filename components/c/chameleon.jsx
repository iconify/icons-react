import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oih00xjoi.css';
import '../../css/a/aul60jrbk.css';
import '../../css/e/e81alkboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oih00xjoi"/><circle class="aul60jrbk"/><line x1="10.25" x2="21" y1="20.25" y2="18.25"/><path class="e81alkboc"/></g>`,
		"fallback": "nodo:chameleon",
	});
}

export default Component;
