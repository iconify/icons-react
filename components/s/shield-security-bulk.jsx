import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zveru6bdd.css';
import '../../css/u/uj0utu2xa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zveru6bdd"/><path class="uj0utu2xa"/></g>`,
		"fallback": "fmicon:shield-security-bulk",
	});
}

export default Component;
