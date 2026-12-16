import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/przt06bma.css';
import '../../css/n/n48oy1bff.css';
import '../../css/f/fchua9kfq.css';
import '../../css/c/c7a66jlwm.css';
import '../../css/l/lisohm2vn.css';
import '../../css/u/u8be8bcbj.css';
import '../../css/u/u5omctb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="przt06bma wm-shadow"/><path class="n48oy1bff"/><path class="fchua9kfq"/><path class="c7a66jlwm"/><path class="lisohm2vn"/><path class="u8be8bcbj"/><path class="u5omctb1n wm-s"/></g>`,
		"fallback": "withicons-retro:copy-plus",
	});
}

export default Component;
