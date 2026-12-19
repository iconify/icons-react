import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oivtx-b9j.css';
import '../../css/b/bn917nbie.css';
import '../../css/c/ctljtlb2r.css';
import '../../css/n/nw2qovbxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oivtx-b9j"/><path class="bn917nbie"/><path class="ctljtlb2r"/><path class="nw2qovbxr"/></g>`,
		"fallback": "fmicon:ranking-support-like-question-bulk",
	});
}

export default Component;
