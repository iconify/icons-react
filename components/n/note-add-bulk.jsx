import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_1jixenq.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/e/e454u6aam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w_1jixenq"/><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="e454u6aam"/></g>`,
		"fallback": "fmicon:note-add-bulk",
	});
}

export default Component;
