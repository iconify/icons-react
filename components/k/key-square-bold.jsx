import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4c8ge9wf.css';
import '../../css/x/x69df5ore.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m4c8ge9wf"/><path class="x69df5ore"/></g>`,
		"fallback": "fmicon:key-square-bold",
	});
}

export default Component;
