import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4tay-_pu.css';
import '../../css/z/zehxkiwtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="f4tay-_pu"/><path class="zehxkiwtg"/><line x1="9" x2="15" y1="6.5" y2="6.5"/></g>`,
		"fallback": "nodo:letter",
	});
}

export default Component;
