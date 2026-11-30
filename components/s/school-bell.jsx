import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hjhmb9bfl.css';
import '../../css/p/py_x0ubxf.css';
import '../../css/d/dpxekxbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hjhmb9bfl"/><path class="py_x0ubxf"/><path class="dpxekxbmh"/></g>`,
		"fallback": "kubai-line:school-bell",
	});
}

export default Component;
