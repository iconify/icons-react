import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ipspieokj.css';
import '../../css/y/ynjw4jt7b.css';
import '../../css/m/muh2glplc.css';
import '../../css/z/z2o2f0bet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ipspieokj"/><path class="ynjw4jt7b"/><path class="muh2glplc"/><path class="z2o2f0bet"/></g>`,
		"fallback": "fmicon:dribbble-outline",
	});
}

export default Component;
