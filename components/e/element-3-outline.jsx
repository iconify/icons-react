import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iuvgh6bok.css';
import '../../css/s/s6mus4b6t.css';
import '../../css/o/o-ci9h6jr.css';
import '../../css/i/ioaezhcxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iuvgh6bok"/><path class="s6mus4b6t"/><path class="o-ci9h6jr"/><path class="ioaezhcxx"/></g>`,
		"fallback": "fmicon:element-3-outline",
	});
}

export default Component;
