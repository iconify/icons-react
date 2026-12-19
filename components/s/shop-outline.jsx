import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vc6ui13pk.css';
import '../../css/y/yrhzi7b4k.css';
import '../../css/v/vx2d60b-j.css';
import '../../css/g/gylyy5bwl.css';
import '../../css/l/lcidezb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vc6ui13pk"/><path class="yrhzi7b4k"/><path class="vx2d60b-j"/><path class="gylyy5bwl"/><path class="lcidezb8y"/></g>`,
		"fallback": "fmicon:shop-outline",
	});
}

export default Component;
