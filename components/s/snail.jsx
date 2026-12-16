import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/elwoe5hqw.css';
import '../../css/d/d247xcbdd.css';
import '../../css/q/qcfltg46u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="elwoe5hqw"/><path class="d247xcbdd"/><path class="qcfltg46u"/></g>`,
		"fallback": "withicons-bauhaus:snail",
	});
}

export default Component;
