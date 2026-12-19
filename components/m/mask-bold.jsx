import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yy3j72bho.css';
import '../../css/g/gx5pz6bfj.css';
import '../../css/h/hqhdfgbqi.css';
import '../../css/m/mh5xt0b8h.css';
import '../../css/t/t0b9s8l2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yy3j72bho"/><path class="gx5pz6bfj"/><path class="hqhdfgbqi"/><path class="mh5xt0b8h"/><path class="t0b9s8l2p"/></g>`,
		"fallback": "fmicon:mask-bold",
	});
}

export default Component;
