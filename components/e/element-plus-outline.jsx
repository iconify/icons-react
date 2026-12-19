import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tu5th941w.css';
import '../../css/o/o-ci9h6jr.css';
import '../../css/i/ioaezhcxx.css';
import '../../css/y/yc456ybio.css';
import '../../css/r/rdt4xo1ph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tu5th941w"/><path class="o-ci9h6jr"/><path class="ioaezhcxx"/><path class="yc456ybio"/><path class="rdt4xo1ph"/></g>`,
		"fallback": "fmicon:element-plus-outline",
	});
}

export default Component;
