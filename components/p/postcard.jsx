import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qcidbg_mr.css';
import '../../css/b/b-iznyc8l.css';
import '../../css/b/blj0_1nia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qcidbg_mr"/><path class="b-iznyc8l"/><path class="blj0_1nia"/></g>`,
		"fallback": "withicons-bauhaus:postcard",
	});
}

export default Component;
