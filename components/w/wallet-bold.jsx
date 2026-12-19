import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qlhez3etu.css';
import '../../css/e/e_nyvfbvj.css';
import '../../css/m/ma3ee0kgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qlhez3etu"/><path class="e_nyvfbvj"/><path class="ma3ee0kgj"/></g>`,
		"fallback": "fmicon:wallet-bold",
	});
}

export default Component;
