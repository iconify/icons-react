import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhzqrtkoz.css';
import '../../css/j/jjabdwb4o.css';
import '../../css/p/pj1gdwlux.css';
import '../../css/f/fa0dtp9-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jhzqrtkoz"/><path class="jjabdwb4o"/><path class="pj1gdwlux"/><path class="fa0dtp9-l"/></g>`,
		"fallback": "nodo:rotate-3d",
	});
}

export default Component;
