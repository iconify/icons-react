import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jt7gyibvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jt7gyibvh"/><line x1="6.25" x2="11.75" y1="9.5" y2="9.5"/><line x1="14" x2="20" y1="11.5" y2="18.5"/><line x1="20" x2="14" y1="11.5" y2="18.5"/></g>`,
		"fallback": "nodo:function",
	});
}

export default Component;
