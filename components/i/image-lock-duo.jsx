import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qab0gobpr.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c-5syjbqy.css';
import '../../css/m/mxw8o1qlh.css';
import '../../css/n/nufft6j-k.css';
import '../../css/p/pr4s2385o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qab0gobpr secondary"/><g class="dt0cm9dhy primary"><path class="c-5syjbqy"/><path class="mxw8o1qlh"/><path class="nufft6j-k"/><path class="pr4s2385o"/></g>`,
		"fallback": "iconaut:image-lock-duo",
	});
}

export default Component;
