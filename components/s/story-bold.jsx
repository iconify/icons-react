import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hhxdcdc6j.css';
import '../../css/h/hyplvs3-r.css';
import '../../css/w/w56up-b0j.css';
import '../../css/z/zj3a4pw1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hhxdcdc6j"/><path class="hyplvs3-r"/><path class="w56up-b0j"/><path class="zj3a4pw1i"/></g>`,
		"fallback": "fmicon:story-bold",
	});
}

export default Component;
