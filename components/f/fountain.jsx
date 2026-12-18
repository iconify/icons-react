import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/llak8r6vj.css';
import '../../css/p/p5p6bjoyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="llak8r6vj"/><line x1="12" x2="12" y1="12" y2="16"/><line x1="12" x2="12" y1="9.5" y2="4.5"/><path class="p5p6bjoyt"/></g>`,
		"fallback": "nodo:fountain",
	});
}

export default Component;
