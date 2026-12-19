import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/n/n10_o8bqc.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/s/s3vu9lbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="n10_o8bqc"/><path class="p5yhjj79m"/><path class="s3vu9lbcs"/></g>`,
		"fallback": "fmicon:textalign-center-outline",
	});
}

export default Component;
