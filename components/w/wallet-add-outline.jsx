import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zd70eebli.css';
import '../../css/o/o4q0-6bkm.css';
import '../../css/n/nrvvimrle.css';
import '../../css/k/khnik-b3k.css';
import '../../css/w/wpdz8qben.css';
import '../../css/l/l7gfy4baa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zd70eebli"/><path class="o4q0-6bkm"/><path class="nrvvimrle"/><path class="khnik-b3k"/><path class="wpdz8qben"/><path class="l7gfy4baa"/></g>`,
		"fallback": "fmicon:wallet-add-outline",
	});
}

export default Component;
