import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mhtjvtbxf.css';
import '../../css/b/bu8rz56zt.css';
import '../../css/x/xvviktb0w.css';
import '../../css/s/schqfubbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mhtjvtbxf"/><path class="bu8rz56zt"/><path class="xvviktb0w"/><path class="schqfubbf"/></g>`,
		"fallback": "kineticons:key-filled",
	});
}

export default Component;
