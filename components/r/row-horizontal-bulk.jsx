import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q--ndfgit.css';
import '../../css/y/yptuw06_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q--ndfgit"/><path class="yptuw06_e"/></g>`,
		"fallback": "fmicon:row-horizontal-bulk",
	});
}

export default Component;
