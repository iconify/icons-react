import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fffcpmbou.css';
import '../../css/o/ohhj8y2ui.css';
import '../../css/x/x7-0ig0sy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="fffcpmbou"/><path class="ohhj8y2ui"/><path class="x7-0ig0sy"/></g>`,
		"fallback": "withicons-bauhaus:folder-output",
	});
}

export default Component;
