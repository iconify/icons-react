import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0drwzbgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0drwzbgc"/><line x1="3" x2="21" y1="4.5" y2="4.5"/><line x1="3" x2="15" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:breakpoint",
	});
}

export default Component;
