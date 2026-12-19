import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tu5th941w.css';
import '../../css/o/o-ci9h6jr.css';
import '../../css/i/ioaezhcxx.css';
import '../../css/z/zd54uybwl.css';
import '../../css/d/dky_618-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tu5th941w"/><path class="o-ci9h6jr"/><path class="ioaezhcxx"/><path class="zd54uybwl"/><path class="dky_618-o"/></g>`,
		"fallback": "fmicon:element-equal-outline",
	});
}

export default Component;
