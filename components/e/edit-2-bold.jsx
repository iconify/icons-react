import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qh2b_gb2t.css';
import '../../css/o/oqt1sfkbl.css';
import '../../css/p/pyi656bho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qh2b_gb2t"/><path class="oqt1sfkbl"/><path class="pyi656bho"/></g>`,
		"fallback": "fmicon:edit-2-bold",
	});
}

export default Component;
