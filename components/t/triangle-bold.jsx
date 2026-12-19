import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a03-bpbht.css';
import '../../css/g/grpzuwbzc.css';
import '../../css/n/ndy6jcfbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a03-bpbht"/><path class="grpzuwbzc"/><path class="ndy6jcfbf"/></g>`,
		"fallback": "fmicon:triangle-bold",
	});
}

export default Component;
