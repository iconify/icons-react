import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w10_li1sp.css';
import '../../css/j/j_f8j5b3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w10_li1sp"/><path class="j_f8j5b3m"/></g>`,
		"fallback": "nodo:session-replay",
	});
}

export default Component;
