import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/r/rlu_vy3cp.css';
import '../../css/h/hoc-fkbro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fh4lmqtdw"/><path class="rlu_vy3cp"/><path class="hoc-fkbro"/></g>`,
		"fallback": "fmicon:element-2-bold",
	});
}

export default Component;
