import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhsaxjbrt.css';
import '../../css/w/w7fgoubir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fhsaxjbrt"/><path class="w7fgoubir"/></g>`,
		"fallback": "fmicon:note-school-learning-bold",
	});
}

export default Component;
