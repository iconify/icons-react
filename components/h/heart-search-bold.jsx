import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ganobybbw.css';
import '../../css/k/koxkwxbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ganobybbw"/><path class="koxkwxbsw"/></g>`,
		"fallback": "fmicon:heart-search-bold",
	});
}

export default Component;
