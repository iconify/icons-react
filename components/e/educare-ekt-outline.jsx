import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fohe5dbbp.css';
import '../../css/k/k9gzd-v4q.css';
import '../../css/u/ubnzcy32i.css';
import '../../css/w/wq9ugbbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fohe5dbbp"/><path class="k9gzd-v4q"/><path class="ubnzcy32i"/><path class="wq9ugbbny"/></g>`,
		"fallback": "fmicon:educare-ekt-outline",
	});
}

export default Component;
