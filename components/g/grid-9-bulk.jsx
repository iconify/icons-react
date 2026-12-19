import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gvnh3gb-i.css';
import '../../css/z/z1-1ytb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gvnh3gb-i"/><path class="z1-1ytb1l"/></g>`,
		"fallback": "fmicon:grid-9-bulk",
	});
}

export default Component;
