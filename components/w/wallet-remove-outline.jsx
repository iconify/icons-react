import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wy-cly0it.css';
import '../../css/z/zd70eebli.css';
import '../../css/l/l7gfy4baa.css';
import '../../css/j/jsrx77bdb.css';
import '../../css/b/buzh5lxlk.css';
import '../../css/m/m8tnlackc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wy-cly0it"/><path class="zd70eebli"/><path class="l7gfy4baa"/><path class="jsrx77bdb"/><path class="buzh5lxlk"/><path class="m8tnlackc"/></g>`,
		"fallback": "fmicon:wallet-remove-outline",
	});
}

export default Component;
