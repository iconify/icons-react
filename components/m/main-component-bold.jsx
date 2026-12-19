import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/klh1ubb-j.css';
import '../../css/p/p3rtifb1j.css';
import '../../css/n/n1xiarj3v.css';
import '../../css/i/iqornucxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="klh1ubb-j"/><path class="p3rtifb1j"/><path class="n1xiarj3v"/><path class="iqornucxc"/></g>`,
		"fallback": "fmicon:main-component-bold",
	});
}

export default Component;
