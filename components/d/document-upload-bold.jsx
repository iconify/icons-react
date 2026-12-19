import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j7vi_bbal.css';
import '../../css/k/kbt_no96w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j7vi_bbal"/><path class="kbt_no96w"/></g>`,
		"fallback": "fmicon:document-upload-bold",
	});
}

export default Component;
