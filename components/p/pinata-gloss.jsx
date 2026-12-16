import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qc_d8xbjj.css';
import '../../css/m/m-o8jhbxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qc_d8xbjj wm-a"/><path class="m-o8jhbxr wm-k"/></g>`,
		"fallback": "withicons:pinata-gloss",
	});
}

export default Component;
