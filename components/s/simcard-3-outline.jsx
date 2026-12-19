import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eku3apb-z.css';
import '../../css/u/ujksupb5t.css';
import '../../css/c/cp96ddc4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eku3apb-z"/><path class="ujksupb5t"/><path class="cp96ddc4x"/></g>`,
		"fallback": "fmicon:simcard-3-outline",
	});
}

export default Component;
