import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ixex5vbkg.css';
import '../../css/k/kwuq4tb5a.css';
import '../../css/n/n6rvhxnwc.css';
import '../../css/h/haiqryniw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ixex5vbkg"/><path class="kwuq4tb5a"/><path class="n6rvhxnwc"/><path class="haiqryniw"/></g>`,
		"fallback": "fmicon:slider-bulk",
	});
}

export default Component;
