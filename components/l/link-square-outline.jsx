import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bqa1kjb9p.css';
import '../../css/n/n3y84jb3x.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bqa1kjb9p"/><path class="n3y84jb3x"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:link-square-outline",
	});
}

export default Component;
