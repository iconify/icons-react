import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly_482brr.css';
import '../../css/z/z697ahbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ly_482brr"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><path class="z697ahbnx"/></g>`,
		"fallback": "nodo:gem",
	});
}

export default Component;
