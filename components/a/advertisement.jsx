import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7ptb2bpo.css';
import '../../css/f/f5rqupb7l.css';
import '../../css/u/ud6lkebdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f7ptb2bpo"/><path class="f5rqupb7l"/><line x1="6.73" x2="10.27" y1="11.25" y2="11.25"/><path class="ud6lkebdf"/></g>`,
		"fallback": "nodo:advertisement",
	});
}

export default Component;
